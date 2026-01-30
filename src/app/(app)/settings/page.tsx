import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
    return (
        <div className="mx-auto grid w-full max-w-6xl gap-2">
            <h1 className="text-3xl font-semibold font-headline">Settings</h1>

            <main className="grid flex-1 gap-4 overflow-auto p-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="relative hidden flex-col items-start gap-8 md:flex lg:col-span-1">
                    <Card className="w-full">
                        <CardHeader>
                            <CardTitle>Google Drive</CardTitle>
                            <CardDescription>Manage your Google Drive connection.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="flex items-center justify-between rounded-lg border p-4">
                                <div>
                                    <p className="font-medium">john.doe@example.com</p>
                                    <p className="text-sm text-green-600">Connected</p>
                                </div>
                                <Button variant="outline">Reconnect</Button>
                           </div>
                           <div>
                               <Label>Main App Folder</Label>
                               <Input readOnly value="/TemplateGeneratorApp" />
                           </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Default Settings</CardTitle>
                             <CardDescription>Set default options for document generation.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-3">
                                <Label>Default Page Size</Label>
                                <Select defaultValue="a4">
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="a4">A4</SelectItem>
                                        <SelectItem value="letter">Letter</SelectItem>
                                        <SelectItem value="legal">Legal</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-3">
                                <Label>Default Resolution/DPI</Label>
                                <Select defaultValue="300">
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="72">72 DPI (Web)</SelectItem>
                                        <SelectItem value="150">150 DPI (Standard)</SelectItem>
                                        <SelectItem value="300">300 DPI (Print)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-3">
                                <Label>Default File Format</Label>
                                 <Select defaultValue="pdf">
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pdf">PDF</SelectItem>
                                        <SelectItem value="png">PNG</SelectItem>
                                        <SelectItem value="jpg">JPG</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                         <CardHeader>
                            <CardTitle>Backup & Restore</CardTitle>
                             <CardDescription>Manage your template backups.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex gap-4">
                            <Button variant="outline">Export All Templates</Button>
                            <Button variant="outline">Import Templates</Button>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
