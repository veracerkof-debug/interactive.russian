// «Natija»: подключение к общей базе (Supabase). ПУСТО — всё работает в режиме «заглушка» (результаты на устройстве + код-строка для учителя).
// Владелец вставляет СВОИ значения из Supabase: Project Settings → API → Project URL и «anon public» key.
// ВАЖНО: ключ «service_role» сюда вставлять НЕЛЬЗЯ — он даёт полный доступ к базе, а этот файл виден всем. Подробно — supabase/INSTRUCTION.md.
window.NATIJA_CFG={url:'',anonKey:''};
