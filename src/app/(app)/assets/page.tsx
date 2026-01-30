import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Plus, Search, Upload } from "lucide-react";
import Image from "next/image";

const assets = {
    logos: [
        { id: 'l1', name: 'School Logo Primary', imageId: 'asset-logo' },
        { id: 'l2', name: 'School Crest', imageId: 'asset-logo' },
    ],
    signatures: [
        { id: 's1', name: 'Principal Signature', imageId: 'asset-signature' },
        { id: 's2', name: 'Director Signature', imageId: 'asset-signature' },
    ],
    backgrounds: [
        { id: 'b1', name: 'Certificate BG 1', imageId: 'asset-background' },
    ],
    images: [
        { id: 'i1', name: 'Campus Photo', imageId: 'asset-image' },
        { id: 'i2', name: 'Graduation 2023', imageId: 'asset-image' },
    ]
}

const AssetGrid = ({ items }: { items: {id: string, name: string, imageId: string}[] }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {items.map(item => {
                const image = PlaceHolderImages.find(p => p.id === item.imageId);
                return (
                    <Card key={item.id} className="group cursor-pointer">
                        <CardContent className="p-2 aspect-square flex items-center justify-center">
                            {image && <Image src={image.imageUrl} alt={item.name} width={200} height={200} className="max-h-full max-w-full object-contain rounded-md" data-ai-hint={image.imageHint} />}
                        </CardContent>
                        <div className="p-2 border-t">
                            <p className="text-sm font-medium truncate group-hover:text-primary">{item.name}</p>
                        </div>
                    </Card>
                );
            })}
        </div>
    )
}

export default function AssetsPage() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search assets..." className="pl-8" />
                </div>
                <Button className="gap-1">
                    <Upload className="h-4 w-4" />
                    Upload Asset
                </Button>
            </div>
            <Tabs defaultValue="all">
                <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="logos">Logos</TabsTrigger>
                    <TabsTrigger value="signatures">Signatures</TabsTrigger>
                    <TabsTrigger value="backgrounds">Backgrounds</TabsTrigger>
                    <TabsTrigger value="images">Images</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="mt-4">
                    <AssetGrid items={[...assets.logos, ...assets.signatures, ...assets.backgrounds, ...assets.images]} />
                </TabsContent>
                <TabsContent value="logos" className="mt-4">
                    <AssetGrid items={assets.logos} />
                </TabsContent>
                <TabsContent value="signatures" className="mt-4">
                    <AssetGrid items={assets.signatures} />
                </TabsContent>
                <TabsContent value="backgrounds" className="mt-4">
                     <AssetGrid items={assets.backgrounds} />
                </TabsContent>
                 <TabsContent value="images" className="mt-4">
                     <AssetGrid items={assets.images} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
