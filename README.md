# Mecenate Feed — тестовое задание №1

Мобильное приложение на React Native + Expo, реализующее экран ленты публикаций
для платформы Mecenate (аналог Patreon/Boosty).

## Стек

- **TypeScript** (strict)
- **React Native + Expo SDK 51** — iOS и Android, запускается в Expo Go
- **React Query** (`@tanstack/react-query`) — серверное состояние, курсорная пагинация, retry
- **MobX** (`mobx`, `mobx-react-lite`) — клиентское состояние (авторизация / UUID токен)
- **axios** — HTTP-клиент
- **expo-image** — кэшируемые изображения
- **expo-crypto** + `AsyncStorage` — генерация и хранение UUID-токена
- **Дизайн-токены** — все стили потребляют `src/theme/tokens.ts`

## Что реализовано

Экран Feed (`src/screens/FeedScreen.tsx`):

- Список постов: аватар, имя автора, заголовок, превью, обложка, счётчики лайков и комментариев
- Курсорная пагинация (`useInfiniteQuery`, подгрузка при `onEndReached`)
- Pull-to-refresh
- Закрытый пост (`tier: "paid"`) — вместо текста показывается заглушка `PaidLock`
- Экран ошибки «Не удалось загрузить публикации» с кнопкой «Повторить» при недоступном API

Авторизация: при первом запуске генерируется UUID (`expo-crypto`), сохраняется
в `AsyncStorage` и отправляется во всех запросах как `Authorization: Bearer <uuid>`.

## Запуск

Требования: **Node 20+**, приложение **Expo Go** на телефоне.

```bash
npm install
npx expo start
```

Отсканируйте QR-код камерой (iOS) или из приложения Expo Go (Android).

### Переменные окружения

Все — опциональные (`EXPO_PUBLIC_*` доступны в рантайме Expo):

| Переменная | Значение по умолчанию | Описание |
|------------|-----------------------|----------|
| `EXPO_PUBLIC_API_BASE_URL` | `https://k8s.mectest.ru/test-app` | Базовый URL API |
| `EXPO_PUBLIC_DEV_TOKEN`    | — | Переопределить авто-генерируемый UUID (для отладки) |

Пример:

```bash
EXPO_PUBLIC_API_BASE_URL=https://k8s.mectest.ru/test-app npx expo start
```

## Структура

```
App.tsx                 # Providers: QueryClient, MobX store, SafeArea
src/
  api/                  # axios client, эндпоинты, типы из OpenAPI
  stores/               # MobX: AuthStore + RootStore context
  hooks/                # usePostsFeed (useInfiniteQuery)
  screens/FeedScreen    # FlatList + RefreshControl + error/loading
  components/           # PostCard, PaidLock, Counter, Avatar, ErrorState, …
  theme/tokens.ts       # дизайн-токены (colors, spacing, radii, typography)
  utils/uuid.ts         # getOrCreateUuid
```

## Проверка

- `npm run typecheck` — `tsc --noEmit`
- Запуск на устройстве, прокрутка вниз, pull-to-refresh
- Включить «Авиарежим» → экран ошибки с кнопкой «Повторить»
- Для быстрой проверки ошибки можно временно передать `simulateError: true` в `usePostsFeed`
