export const topicIds = ["objects", "unions", "generics"] as const;

export type TopicId = (typeof topicIds)[number];
export type TopicStatus = "ready" | "draft" | "next";
export type TopicLevel = "base" | "practice" | "deep";

export type SandboxTopic = {
  id: TopicId;
  title: string;
  level: TopicLevel;
  status: TopicStatus;
  tags: readonly string[];
  summary: string;
  code: string;
  checks: readonly string[];
};

export const sandboxTopics = [
  {
    id: "objects",
    title: "Typed objects",
    level: "base",
    status: "ready",
    tags: ["type aliases", "readonly", "satisfies"],
    summary: "Описываем форму данных заранее и ловим ошибки до запуска.",
    code: `type User = {
  readonly id: string;
  name: string;
  role: "student" | "mentor";
};

const user = {
  id: "u_001",
  name: "Alex",
  role: "student",
} satisfies User;`,
    checks: [
      "role принимает только student или mentor",
      "id нельзя переписать после создания",
      "лишние и пропущенные поля видно в редакторе",
    ],
  },
  {
    id: "unions",
    title: "Discriminated unions",
    level: "practice",
    status: "draft",
    tags: ["union", "narrowing", "exhaustive checks"],
    summary: "Моделируем разные состояния так, чтобы невозможное не собиралось.",
    code: `type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function getLabel(state: RequestState) {
  if (state.status === "success") {
    return state.data.join(", ");
  }

  return state.status;
}`,
    checks: [
      "data доступна только при success",
      "message доступен только при error",
      "новый status заставит обновить обработчики",
    ],
  },
  {
    id: "generics",
    title: "Generics",
    level: "deep",
    status: "next",
    tags: ["generic functions", "constraints", "inference"],
    summary: "Пишем переиспользуемые функции без потери конкретных типов.",
    code: `function pickById<T extends { id: string }>(
  items: readonly T[],
  id: string,
) {
  return items.find((item) => item.id === id);
}`,
    checks: [
      "функция работает с любым объектом, где есть id",
      "результат сохраняет исходный тип элемента",
      "readonly массив защищает входные данные от мутаций",
    ],
  },
] as const satisfies readonly SandboxTopic[];

export const topicStats = sandboxTopics.reduce(
  (stats, topic) => {
    stats[topic.status] += 1;
    return stats;
  },
  { ready: 0, draft: 0, next: 0 } satisfies Record<TopicStatus, number>,
);
