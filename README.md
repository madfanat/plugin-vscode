# Плагин plugin-vscode

**Выполнил:** Смолянкин Тимофей (М3103)

## Описание
Плагин находит c-style касты и заменяет их на C++ касты.

## Функции
- **Замена:** Замена `(Type)var` в `static_cast<Type>(var)` или `reinterpret_cast<Type>(var)` в зависимости от типа (укзаатель или нет).
- **Хоткей:** `ctrl + alt + r`.

## Как использовать
1. Открыть код `.cpp` или `.h`.
2. Нажать `ctrl + alt + r`.
3. Всеы касты будут заменены.

## Архитектура
```mermaid
graph TD
    User((User)) -->|Нажимает сtrl+alt+r| UI[VSCode UI]
    UI --> ExtHost[Extension Host Process]
    
    subgraph "plugin-vscode"
        Entry["extension.ts: activate()"]
        Command[c-cast-killer.replace]
        Logic[Поиск вхождений]
        Edit[Замена]
    end

    ExtHost --> Entry
    Entry --> Command
    Command --> Logic
    Logic --> Edit
    Edit --> UI
    UI --> User
```