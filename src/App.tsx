import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function App() {
  return (
    <div className="flex h-screen items-center justify-center bg-zinc-950 p-6 text-white">
      <Card className="w-[350px] bg-zinc-900 border-zinc-800 text-white">
        <CardHeader>
          <CardTitle>Resume Maker</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-zinc-400">
            Let's start building your resume.
          </p>
          <Button className="w-full">Create New Resume</Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default App