---
title: Как это работает
description: "Как SymbolTrail строит граф кода, хранит его в SQLite, обновляет по изменениям и передаёт агенту контекст без повторов."
section: Помощь
aside: false
pageClass: st-how-page
---

<script setup>
import ScenarioFlow from "./.vitepress/theme/components/ScenarioFlow.vue";
import "./.vitepress/theme/components/how-it-works.css";
</script>

# Как это работает

<p class="st-lead">SymbolTrail строит граф кода, обновляет его после изменений и передаёт ИИ-агенту нужные связи и фрагменты исходников.</p>

<nav class="st-how-nav" aria-label="Разделы устройства SymbolTrail">

[Сборка индекса](#pipeline) · [Обновление графа](#incremental) · [Контекст агента](#cards)

</nav>

## Из исходников в базу {#pipeline}

При [сборке индекса](/indexing#разовая-сборка) SymbolTrail находит файлы JavaScript и TypeScript в выбранных репозиториях.

<figure class="st-how-diagram" aria-label="Разбор кода, поиск файлов по импортам, семантический анализ и запись в SQLite">
  <ol class="st-how-flow st-how-flow-four" role="list">
    <li class="st-how-step">
      <span class="st-how-number" aria-hidden="true">1</span>
      <strong>Разобрать код</strong>
      <p>Tree-sitter разбирает файл. SymbolTrail сохраняет объявления, импорты, экспорты и точные места использования.</p>
    </li>
    <li class="st-how-step">
      <span class="st-how-number" aria-hidden="true">2</span>
      <strong>Найти файлы</strong>
      <p>По пути в импорте SymbolTrail находит нужный файл.</p>
    </li>
    <li class="st-how-step">
      <span class="st-how-number" aria-hidden="true">3</span>
      <strong>Семантический анализ</strong>
      <p>SymbolTrail ищет объявления по именам и импортам. Если цель зависит от типа объекта, помогает TypeScript.</p>
    </li>
    <li class="st-how-step st-how-step-accent">
      <span class="st-how-number" aria-hidden="true">4</span>
      <strong>Сохранить граф</strong>
      <p>Связи попадают в SQLite. Их читают MCP, CLI и веб-интерфейс.</p>
    </li>
  </ol>
  <figcaption>Разбор файлов и поиск целей могут выполняться параллельно внутри своих этапов.</figcaption>
</figure>

### Как SymbolTrail разбирает один файл

Функция `foo` в `a.js` вызывает `bar()` и сразу запускает `run()` у результата.

```js
import { bar } from "./b.js";

export function foo() {
  return bar().run();
}
```

В строке с `return` парсер видит два вызова. Он запоминает, где они стоят и что оба находятся в `foo`. Если на одной строке написано `client.run(); cache.run()`, он сохранит и точное место каждого вызова, и имя объекта.

`bar()` легко найти по импорту из `b.js`. Чтобы найти `run()`, SymbolTrail спрашивает TypeScript, что возвращает `bar()`. В карточке `context` с `direction: "outgoing"` можно увидеть оба вызова из `foo` и перейти к их объявлениям. Если возможных целей несколько, карточка может показать варианты.

Можно импортировать `bar` под именем `make` и вызвать `make()`. Парсер сохранит оба имени, и переход всё равно приведёт к `bar` в `b.js`. В JSX он отмечает места, где используются компоненты вроде `<App />`.

С флагом `--blame` SymbolTrail также добавляет сведения о том, кто и в каком коммите менял строки.

## Одна база для связанных репозиториев

Несколько репозиториев могут входить в один индекс. Имя репозитория, файл и позиция объявления позволяют различать одноимённые символы. Межрепозиторные связи доступны между участниками этого индекса.

<figure class="st-how-diagram st-how-panel" aria-label="Репозитории объединяются в SQLite; MCP, CLI и веб-интерфейс читают этот индекс">
  <div class="st-how-store">
    <div class="st-how-stack">
      <div class="st-how-node"><strong>Приложение</strong><code>a.js · foo</code></div>
      <div class="st-how-node"><strong>Общая библиотека</strong><code>b.js · bar</code></div>
      <div class="st-how-node"><strong>Другой репозиторий</strong><span>Свой код и зависимости</span></div>
    </div>
    <span class="st-how-arrow" aria-hidden="true">→</span>
    <div class="st-how-database">
      <svg viewBox="0 0 64 58" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false">
        <ellipse cx="32" cy="11" rx="25" ry="8" />
        <path d="M7 11v35c0 4.4 11.2 8 25 8s25-3.6 25-8V11M7 28c0 4.4 11.2 8 25 8s25-3.6 25-8" />
      </svg>
      <strong>SQLite</strong>
      <span>Локальная база индекса</span>
      <div class="st-how-tags"><span>Файлы</span><span>Объявления</span><span>Связи</span><span>Результаты разбора</span><span>Хеши</span></div>
    </div>
    <span class="st-how-arrow" aria-hidden="true">→</span>
    <div class="st-how-stack">
      <div class="st-how-node"><strong>MCP</strong><span>Карточки для ИИ-агента</span></div>
      <div class="st-how-node"><strong>CLI</strong><span>Запросы из терминала</span></div>
      <div class="st-how-node"><strong>Веб-интерфейс</strong><span>Граф для исследования вручную</span></div>
    </div>
  </div>
  <figcaption>База сохраняется между запусками. MCP читает нужные SQL-срезы, не загружая весь граф в память.</figcaption>
</figure>

Для каждого репозитория изменения записываются транзакцией. Запросы используют уже опубликованные данные; следующий запуск индексатора продолжает работу с той же базой.

## Что пересчитывается после правки {#incremental}

При повторной сборке SymbolTrail ищет изменения по Git, сведениям о файлах и контрольным суммам их содержимого. Изменившиеся файлы он разбирает заново. Для остальных берёт результаты разбора из базы.

<figure class="st-how-diagram st-how-panel" aria-label="SymbolTrail заново разбирает изменившийся b.js и берёт прежний результат разбора a.js, чтобы обновить связи">
  <div class="st-how-branch">
    <div class="st-how-stack">
      <div class="st-how-file-row"><code>b.js</code><span>Функцию bar изменили</span><strong>Новый разбор</strong></div>
      <div class="st-how-file-row"><code>a.js</code><span>Вызывает bar</span><strong>Прежний разбор</strong></div>
    </div>
    <span class="st-how-arrow" aria-hidden="true">→</span>
    <div class="st-how-result">
      <strong>Обновлённые связи</strong>
      <p>SymbolTrail проверяет связи в обоих файлах.</p>
      <span class="st-how-result-tail">Публикация в SQLite</span>
    </div>
  </div>
  <figcaption>В <code>b.js</code> заменили <code>return new LocalRunner()</code> на <code>return new RemoteRunner()</code>. При следующей сборке SymbolTrail свяжет вызов <code>bar().run()</code> в <code>a.js</code> с методом <code>RemoteRunner.run()</code>.</figcaption>
</figure>

Если изменений для индекса нет, SymbolTrail пропускает разбор и поиск связей.

## Watch: граф обновляется после сохранения

Режим [watch](/indexing#автоматическое-обновление-watch) обновляет индекс и продолжает следить за исходниками и настройками путей.

<figure class="st-how-diagram" aria-label="Цикл watch: сохранить файл, объединить события, выполнить инкрементальную сборку, опубликовать изменения">
  <ol class="st-how-flow st-how-flow-four" role="list">
    <li class="st-how-step"><span class="st-how-number" aria-hidden="true">1</span><strong>Сохранение файла</strong><p>Watch получает событие об изменении.</p></li>
    <li class="st-how-step"><span class="st-how-number" aria-hidden="true">2</span><strong>Очередь событий</strong><p>Близкие сохранения объединяются в один запуск.</p></li>
    <li class="st-how-step"><span class="st-how-number" aria-hidden="true">3</span><strong>Инкремент</strong><p>Индексатор обрабатывает накопленные изменения.</p></li>
    <li class="st-how-step st-how-step-accent"><span class="st-how-number" aria-hidden="true">4</span><strong>Новая публикация</strong><p>MCP подхватывает данные без перезапуска.</p></li>
  </ol>
  <div class="st-how-loop"><span aria-hidden="true">↻</span> Новые события во время сборки переходят в следующий проход.</div>
</figure>

Пока идёт обновление, MCP читает опубликованную версию связей. Если сборка завершается с ошибкой, её события возвращаются в очередь для повторной обработки.

## Карточки: связи и код по задаче {#cards}

MCP возвращает компактные текстовые карточки. Они объединяют адреса объявлений, роли использований и доступные фрагменты исходников. Карточка <code>context</code> показывает потребителей объявления, исходящие вызовы или оба блока в зависимости от <code>direction</code>.

<figure class="st-how-diagram st-how-pair" aria-label="Схема карточки: выбранное объявление, цель вызова и фрагмент исходника; преимущества: точные адреса, роли и продолжения">
  <div class="st-how-card-preview">
    <div class="st-how-card-title"><code>context · outgoing</code><span>Схема содержимого карточки</span></div>
    <div class="st-how-card-body">
      <div class="st-how-card-line"><span>Объявление</span><code>foo · a.js</code></div>
      <div class="st-how-card-line"><span>Вызов</span><code>a.js:4:10 call bar · → bar b.js:1</code></div>
      <div class="st-how-code"><code>3 function foo() {<br />4 &nbsp; return bar();<br />5 }</code></div>
      <div class="st-how-card-line"><span>Продолжение</span><code>page context(…)</code></div>
    </div>
  </div>
  <div class="st-how-stack">
    <div class="st-how-benefit"><strong>Точные адреса</strong><p>Переход к объявлению и месту использования с учётом файла и репозитория.</p></div>
    <div class="st-how-benefit"><strong>Роли связей</strong><p>Вызов, чтение и типовой контракт сохраняют свой смысл.</p></div>
    <div class="st-how-benefit"><strong>Продолжения</strong><p>Большую выборку и длинный исходник можно получить частями через <code>more</code>.</p></div>
  </div>
</figure>

## Кэш запросов и дедупликация контекста

Кэш сокращает повторные вычисления. Дедупликация сокращает повторную передачу исходников. Они работают независимо, поэтому вытеснение модели из кэша не стирает сведения о коде, который агент уже получил.

<div class="st-how-pair st-how-diagram">
  <section class="st-how-panel st-how-cache" aria-labelledby="how-cache-title">
    <h3 id="how-cache-title">Переиспользовать модель ответа</h3>
    <div class="st-how-mini-flow"><span>Тот же запрос</span><span aria-hidden="true">→</span><strong>Кэш модели</strong><span aria-hidden="true">→</span><span>Карточка</span></div>
    <p>По имени инструмента и параметрам кэш возвращает подготовленную модель. Переход по страницам может использовать ту же выборку.</p>
    <p>У записей есть срок жизни и общий бюджет памяти. Новая версия индекса делает прежние модели неактуальными.</p>
  </section>
  <section class="st-how-panel st-how-dedup" aria-labelledby="how-dedup-title">
    <h3 id="how-dedup-title">Передать только новый код</h3>
    <div class="st-how-coverage-row"><span>Уже получено</span><code>a.js:1–12</code></div>
    <div class="st-how-coverage-row"><span>Новый запрос</span><code>a.js:8–18</code></div>
    <div class="st-how-coverage-row st-how-coverage-new"><span>Добавить в контекст</span><code>a.js:13–18</code></div>
    <p>Реестр в экземпляре MCP учитывает переданные строки и хеш файла. Изменённый исходник снова доступен для передачи.</p>
  </section>
</div>

При пересечении запросов карточка сохраняет сведения о связях, а уже доставленные строки исходника заменяются отметкой о переданном контексте. Агент получает новые участки кода, не накапливая одинаковые фрагменты с каждым обращением.

## Оркестратор: маршрут исследования

Навык <code>graph-orchestrator</code> помогает агенту выбирать следующий шаг. Агент определяет, какого факта не хватает для ответа, запрашивает подходящую карточку и проверяет важные переходы по исходникам.

<ScenarioFlow scenario="explain" />

Если часть цепочки остаётся неясной, агент уточняет её следующим запросом или читает нужный участок файла. Граф даёт адреса и записанные связи, а объяснение поведения агент строит после проверки кода. Уже полученный контекст используется в следующих шагах.

Начните с [настройки индекса](/indexing) и [подключения MCP](/mcp). Примеры задач и маршрутов собраны в [сценариях использования](/use-cases).
