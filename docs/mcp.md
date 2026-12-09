# Подключение MCP

<p class="st-lead">Дайте AI-агенту прямой доступ к графу связей вашего проекта.</p>

MCP-сервер SymbolTrail предоставляет **6 инструментов** для исследования кода. Клиент запускает сервер и получает через `stdio` структурированные текстовые карточки с найденными точками и связями.

## Перед подключением

Установите npm-пакет или запустите `npm run install:all` в корне репозитория SymbolTrail. Для запросов MCP нужен [индекс проекта](/getting-started). Его можно собрать после настройки клиента.

> 💡 **Важно:** MCP-сервер только _читает_ подготовленную базу данных. Он не запускает и не управляет процессом индексации.

## Настройка через установщик {#setup}

После установки пакета `setup` можно запустить из любой папки. Передайте абсолютный путь к проекту, где нужно настроить MCP. Для запуска из исходников выполните `npm run setup` в корне репозитория SymbolTrail.

::: code-group

```sh [npm-пакет]
symboltrail setup --project /absolute/path/to/project --agent cursor
```

```sh [Из репозитория]
npm run setup -- --project path/to/project --agent cursor
```

:::

Установщик добавит сервер `SymbolTrail` в настройки агента и скопирует в проект `graph-orchestrator`, `graph-bugfix` и `symboltrail-help`. Эти файлы содержат [инструкции для агента](#навыки-агента).

В npm-версии установщик также создаёт `~/.SymbolTrail/index-roots.json`, если его ещё нет. Чтобы хранить индексы в другой папке, укажите её в [`SYMBOLTRAIL_HOME`](/indexing#каталог-данных).

### Интеграция с OpenSpec

С флагом `--openspec` установщик копирует конфигурацию и шаблоны в папку `openspec` вашего проекта.

::: code-group

```sh [npm-пакет]
symboltrail setup --project /absolute/path/to/project --agent cursor --openspec
```

```sh [Из репозитория]
npm run setup -- --project path/to/project --agent cursor --openspec
```

:::

- `config.yaml` с выбранной схемой `graph-spec`.
- `schemas/graph-spec/` с YAML-схемой и шаблонами: `proposal`, `impact`, `specs`, `design` и `tasks`.

::: info Если OpenSpec не перенесён
При конфликте с существующими файлами или наличии `openspec/config.yml` установщик пропустит весь комплект OpenSpec (настройка MCP и навыков при этом продолжится).

В этом случае перенесите `openspec/config.yaml` и `openspec/schemas/graph-spec/` вручную или попросите агента объединить их с настройками проекта. Установщик покажет источник, назначение и конфликтующие пути. Если файлы совпадают с поставляемыми, повторный перенос не требуется.
:::

### Поддержка нескольких агентов

Установщик поддерживает `cursor`, `codex` и `gigacode`. Чтобы настроить несколько клиентов сразу, перечислите их через запятую:

::: code-group

```sh [npm-пакет]
symboltrail setup --project /absolute/path/to/project --agent cursor,codex,gigacode
```

```sh [Из репозитория]
npm run setup -- --project path/to/project --agent cursor,codex,gigacode
```

:::

Установщик записывает конфигурацию MCP и копирует навыки в следующие места целевого проекта.

| Агент            | Файл конфигурации MCP     | Куда `setup` копирует навыки |
| :--------------- | :------------------------ | :--------------------------- |
| **Cursor**       | `.cursor/mcp.json`        | `.cursor/skills/`            |
| **Codex**        | `.codex/config.toml`      | `.codex/skills/`             |
| **GigaCode CLI** | `.gigacode/settings.json` | `.gigacode/skills/`          |

В GigaCode CLI сервер `SymbolTrail` добавляется в секцию `mcpServers` проектного файла настроек. [Документация GigaCode CLI по MCP](https://gitverse.ru/docs/ai/ai-assistant-gigacode/gigacode-cli/mcp).

Параметр `--skills-dir <путь>` меняет каталог назначения навыков. Укажите путь относительно корня целевого проекта. Остальные параметры есть в справке.

::: code-group

```sh [npm-пакет]
symboltrail setup --help
```

```sh [Из репозитория]
npm run setup -- --help
```

:::

::: tip После установки
Перезапустите редактор или сессию агента.
После переноса установки SymbolTrail повторите `setup`, чтобы обновить пути в конфигурации клиента.
:::

## Ручной запуск

::: code-group

```sh [npm-пакет]
symboltrail mcp
```

```sh [Из репозитория]
npm run mcp
```

:::

При ручной настройке выберите конфигурацию для своей установки. Если редактор ищет команды в другом `PATH`, впишите абсолютный путь к `symboltrail`. Если запускаете сервер из исходников, подставьте абсолютные пути к файлам SymbolTrail.

::: code-group

```json [npm-пакет]
{
  "mcpServers": {
    "SymbolTrail": {
      "command": "symboltrail",
      "args": ["mcp"]
    }
  }
}
```

```json [Из репозитория]
{
  "mcpServers": {
    "SymbolTrail": {
      "command": "node",
      "args": [
        "--import",
        "file:///absolute/path/to/symboltrail-source/node_modules/tsx/dist/loader.mjs",
        "/absolute/path/to/symboltrail-source/src/mcp-graph/index.ts"
      ],
      "cwd": "/absolute/path/to/symboltrail-source"
    }
  }
}
```

:::

Сервер берёт индекс из поля `active` в [`index-roots.json`](/indexing#каталог-данных). Чтобы выбрать другой, задайте `FILEGRAPH_SET` в настройках MCP-клиента.

## Проверка подключения

Убедитесь, что ваш клиент видит все шесть инструментов SymbolTrail.

`find`, `context`, `map`, `review`, `cycles` и `dead`.

**Пример запроса агенту для проверки:**

> Найди объявление `foo` и передай в `context` путь к файлу, `symbol: "foo"` и `direction: "incoming"`. Прочитай текущий код найденных мест. Отдели записанные связи от предположений о выполнении.

_(Замените `foo` на реальное имя из вашего проекта. Формат прямых вызовов инструментов описан в [справочнике инструментов](/tools))._

## Навыки агента (Skills) {#навыки-агента}

Для максимальной эффективности используйте встроенные навыки:

- `graph-orchestrator` помогает исследовать код, находить объявления и связи и проверять важные места по исходникам.
- `graph-bugfix` помогает найти причину ошибки, внести запрошенное исправление и проверить его.
- `symboltrail-help` объясняет установку, подключение MCP, настройку индекса и доступные команды.

Чтобы связи в графе всегда были актуальными, держите включённым режим автоматического обновления [watch](/indexing#автоматическое-обновление-watch).
