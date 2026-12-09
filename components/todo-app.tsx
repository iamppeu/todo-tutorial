"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import {
  ClipboardListIcon,
  ListChecksIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTodos, type Todo } from "@/hooks/use-todos"
import { cn } from "@/lib/utils"

type Filter = "all" | "active" | "completed"

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행중" },
  { value: "completed", label: "완료" },
]

// localStorage 지원 여부는 바뀌지 않으므로 구독할 이벤트가 없다
const subscribeNothing = () => () => {}

export function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } =
    useTodos()
  const [draft, setDraft] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  const completedCount = todos.filter((todo) => todo.completed).length

  const visibleTodos = todos.filter((todo) =>
    filter === "all"
      ? true
      : filter === "active"
        ? !todo.completed
        : todo.completed
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 한글 조합 중 Enter는 무시 (중복 추가 방지)
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return
    const text = draft.trim()
    if (!text) return
    addTodo(text)
    setDraft("")
    // 새 항목이 필터에 가려지지 않도록 전체 보기로 돌아간다
    setFilter("all")
  }

  const canSave = useSyncExternalStore(
    subscribeNothing,
    () => "localStorage" in window,
    // 서버는 브라우저 기능을 알 수 없으므로 대부분의 경우인 "저장됨"으로 그린다.
    // hydration이 끝난 뒤 실제 브라우저 값으로 다시 그려 불일치 에러를 막는다
    () => true
  )

  const total = todos.length
  const remaining = total - completedCount
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100)

  return (
    <div className="flex flex-col gap-4">
      {total > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-muted-foreground">
              <span className="font-semibold text-foreground">{total}</span>개
              중{" "}
              <span className="font-semibold text-primary">
                {completedCount}
              </span>
              개 완료
            </span>
            <span className="font-medium text-muted-foreground tabular-nums">
              {percent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="완료 비율"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="h-2 overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col gap-3 border-b bg-muted/30 p-4">
          <div className="relative">
            <PlusIcon
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="할 일을 입력하고 Enter"
              aria-label="새 할 일"
              autoFocus
              className="h-10 bg-background pl-9"
            />
          </div>
          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <TabsList aria-label="필터" className="w-full">
              {FILTERS.map(({ value, label }) => (
                <TabsTrigger key={value} value={value} className="flex-1">
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {visibleTodos.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              {todos.length === 0 ? (
                <ClipboardListIcon
                  aria-hidden
                  className="size-6 text-muted-foreground"
                />
              ) : (
                <ListChecksIcon
                  aria-hidden
                  className="size-6 text-muted-foreground"
                />
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {todos.length === 0
                ? "할 일이 없습니다"
                : "해당하는 할 일이 없습니다"}
            </p>
          </div>
        ) : (
          <ul className="divide-y">
            {visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={() => toggleTodo(todo.id)}
                onDelete={() => deleteTodo(todo.id)}
                onEdit={(text) => editTodo(todo.id, text)}
              />
            ))}
          </ul>
        )}

        {total > 0 && (
          <div className="flex min-h-12 items-center justify-between gap-2 border-t bg-muted/30 px-4 py-1.5 text-xs text-muted-foreground">
            <span>
              {remaining > 0 ? `남은 할 일 ${remaining}개` : "모두 완료했어요"}
            </span>
            {completedCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCompleted}
                className="-mr-2 text-muted-foreground hover:text-destructive"
              >
                완료한 일 지우기 ({completedCount})
              </Button>
            )}
          </div>
        )}
      </section>

      <p className="text-center text-xs text-muted-foreground">
        {canSave
          ? "할 일은 이 브라우저에 저장됩니다"
          : "이 브라우저에서는 할 일이 저장되지 않습니다"}
      </p>
    </div>
  )
}

function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: {
  todo: Todo
  onToggle: () => void
  onDelete: () => void
  onEdit: (text: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(todo.text)
  // 편집 종료 후 언마운트 시 발생하는 blur가 다시 저장하지 않도록 막는다
  const editingRef = useRef(false)

  const startEdit = () => {
    setValue(todo.text)
    editingRef.current = true
    setEditing(true)
  }

  const finish = () => {
    editingRef.current = false
    setEditing(false)
  }

  const commit = () => {
    if (!editingRef.current) return
    const text = value.trim()
    // 빈 값이면 원래 텍스트 유지
    if (text && text !== todo.text) onEdit(text)
    finish()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === "Enter") commit()
    if (e.key === "Escape") finish()
  }

  return (
    <li
      className={cn(
        "group flex min-h-14 items-center gap-3 px-4 transition-colors hover:bg-muted/40",
        todo.completed && "bg-muted/20"
      )}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={onToggle}
        aria-label={`${todo.text} 완료`}
      />
      {editing ? (
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commit}
          aria-label="할 일 수정"
          autoFocus
          className="h-9 flex-1"
        />
      ) : (
        <span
          onDoubleClick={startEdit}
          className={cn(
            "flex-1 cursor-text py-3 text-sm break-all transition-colors select-none",
            todo.completed &&
              "text-muted-foreground line-through decoration-muted-foreground/60"
          )}
        >
          {todo.text}
        </span>
      )}
      {/* 마우스를 쓰는 넓은 화면에서는 hover·포커스 때만 버튼을 보여 목록을 깔끔하게 둔다 */}
      <div className="flex items-center gap-0.5 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
        {!editing && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={startEdit}
            aria-label={`${todo.text} 수정`}
            className="text-muted-foreground"
          >
            <PencilIcon />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onDelete}
          aria-label={`${todo.text} 삭제`}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2Icon />
        </Button>
      </div>
    </li>
  )
}
