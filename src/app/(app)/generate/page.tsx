import { GenerationWizard } from "@/components/generation/generation-wizard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function GeneratePage() {
    return (
        <div className="container mx-auto py-10">
            <Card className="max-w-5xl mx-auto">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-headline">Generate Documents</CardTitle>
                    <CardDescription>Follow the steps to generate your documents in bulk.</CardDescription>
                </CardHeader>
                <CardContent>
                    <GenerationWizard />
                </CardContent>
            </Card>
        </div>
    )
}
