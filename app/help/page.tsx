import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "사용법 · todo",
  description: "오늘의 할 일 앱 사용법 안내",
}

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "할 일 추가하기",
    items: [
      "맨 위 입력칸에 할 일을 적고 Enter를 누르면 목록 맨 위에 추가됩니다.",
      "빈칸이나 공백만 입력하면 추가되지 않습니다.",
      "추가하면 필터가 자동으로 '전체'로 돌아가 새 항목이 바로 보입니다.",
    ],
  },
  {
    title: "완료 표시하기",
    items: [
      "할 일 왼쪽의 체크박스를 누르면 완료로 표시되고 글자에 줄이 그어집니다.",
      "다시 누르면 진행중으로 되돌아갑니다.",
    ],
  },
  {
    title: "할 일 수정하기",
    items: [
      "연필 버튼을 누르거나 할 일 글자를 두 번 클릭하면 수정할 수 있습니다.",
      "Enter를 누르거나 입력칸 밖을 클릭하면 저장됩니다.",
      "Esc를 누르면 수정을 취소합니다. 내용을 모두 지우면 원래 글이 유지됩니다.",
    ],
  },
  {
    title: "삭제하기",
    items: [
      "휴지통 버튼을 누르면 해당 할 일이 바로 삭제됩니다.",
      "완료한 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타나 한 번에 지울 수 있습니다.",
    ],
  },
  {
    title: "필터로 골라 보기",
    items: [
      "'전체'는 모든 할 일을, '진행중'은 아직 끝나지 않은 일을, '완료'는 끝낸 일만 보여 줍니다.",
    ],
  },
  {
    title: "저장",
    items: [
      "할 일은 지금 쓰는 브라우저에 자동으로 저장되어 새로고침해도 남아 있습니다.",
      "다른 브라우저나 기기와는 공유되지 않습니다. 같은 브라우저의 다른 탭에는 바로 반영됩니다.",
    ],
  },
]

export default function HelpPage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="-ml-2 self-start text-muted-foreground"
        >
          <Link href="/">
            <ArrowLeftIcon />
            할 일 목록으로
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
        <p className="text-sm text-muted-foreground">
          오늘의 할 일 앱을 쓰는 방법을 안내합니다.
        </p>
      </div>
      <div className="flex flex-col gap-6">
        {SECTIONS.map(({ title, items }) => (
          <section key={title} className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold">{title}</h2>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
