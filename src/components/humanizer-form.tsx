
"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { humanizeAll } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Copy,
  Download,
  Sparkles,
  Book,
  Briefcase,
  BrainCircuit,
  Globe,
  Repeat,
  CopyPlus,
  SpellCheck,
  Smile,
  Split,
  Bot,
} from "lucide-react";

const formSchema = z.object({
  text: z.string().min(20, {
    message: "Please enter at least 20 characters to humanize.",
  }),
  style: z
    .enum([
      "Human Casual",
      "Professional",
      "Academic",
      "Creative",
      "Story-like",
      "Ultra Humanized",
      "SEO-friendly",
      "Simple English",
      "Kid-friendly",
      "Expert tone",
    ])
    .default("Ultra Humanized"),
  creativity: z.number().min(0).max(1).default(0.7),
  tone: z.number().min(0).max(1).default(0.5),
  length: z.enum(["same", "shorter", "longer"]).default("same"),
  sentenceBySentence: z.boolean().default(false),
  grammarCheck: z.boolean().default(false),
  toneAdjustment: z.boolean().default(false),
  lengthAdjustment: z.boolean().default(false),
  removeAITone: z.boolean().default(false),
  creativeEnhancement: z.boolean().default(false),
  simplifyComplexText: z.boolean().default(false),
  professionalRewrite: z.boolean().default(false),
  seoRewrite: z.boolean().default(false),
  paraphrasedVersions: z.boolean().default(false),
  multipleVariations: z.boolean().default(false),
});

type FormValues = z.infer<typeof formSchema>;

const styleOptions = [
    "Human Casual",
    "Professional",
    "Academic",
    "Creative",
    "Story-like",
    "Ultra Humanized",
    "SEO-friendly",
    "Simple English",
    "Kid-friendly",
    "Expert tone",
  ] as const;

const extraFeatures = [
    { id: 'removeAITone', label: 'Remove AI Tone', icon: BrainCircuit },
    { id: 'creativeEnhancement', label: 'Creative Enhancement', icon: Sparkles },
    { id: 'simplifyComplexText', label: 'Simplify Complex Text', icon: Book },
    { id: 'professionalRewrite', label: 'Professional Rewrite', icon: Briefcase },
    { id: 'seoRewrite', label: 'SEO Rewrite', icon: Globe },
    { id: 'grammarCheck', label: 'Grammar Check', icon: SpellCheck },
    { id: 'toneAdjustment', label: 'Tone Adjustment', icon: Smile },
    { id: 'sentenceBySentence', label: 'Sentence-by-sentence Rewrite', icon: Split },
    { id: 'paraphrasedVersions', label: 'Paraphrased Versions', icon: Repeat },
    { id: 'multipleVariations', label: 'Multiple Variations', icon: CopyPlus },
] as const;

export function HumanizerForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [outputs, setOutputs] = useState({
    humanized: "",
    simplified: "",
    professional: "",
  });
  const [activeTab, setActiveTab] = useState("humanized");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: " ".repeat(20),
      ...formSchema.parse({ text: " ".repeat(20) })
    },
  });

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      setOutputs({ humanized: "", simplified: "", professional: "" });
      const result = await humanizeAll(values);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "An error occurred",
          description: result.error,
        });
      } else {
        setOutputs({
          humanized: result.humanized || "",
          simplified: result.simplified || "",
          professional: result.professional || "",
        });
      }
    });
  };

  const activeContent = outputs[activeTab as keyof typeof outputs] || "";

  const handleCopy = () => {
    if (!activeContent) return;
    navigator.clipboard.writeText(activeContent);
    toast({ title: "Copied to clipboard!" });
  };

  const handleDownload = () => {
    if (!activeContent) return;
    const blob = new Blob([activeContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTab}_output.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">Your Text</CardTitle>
              <CardDescription>
                Enter the text you want to humanize.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-4">
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem className="flex flex-1 flex-col">
                    <FormControl>
                      <Textarea
                        placeholder="Humanize this text with perfect originality, natural flow, and human emotion while keeping the meaning the same..."
                        className="flex-1 resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="style"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Style</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a style" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {styleOptions.map((style) => (
                            <SelectItem key={style} value={style}>
                              {style}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="length"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                        <FormLabel>Length</FormLabel>
                        <FormControl>
                            <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex items-center space-x-4"
                            >
                            <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="shorter" />
                                </FormControl>
                                <FormLabel className="font-normal">Shorter</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="same" />
                                </FormControl>
                                <FormLabel className="font-normal">Same</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="longer" />
                                </FormControl>
                                <FormLabel className="font-normal">Longer</FormLabel>
                            </FormItem>
                            </RadioGroup>
                        </FormControl>
                        </FormItem>
                    )}
                 />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="creativity"
                  render={({ field: { value, onChange } }) => (
                    <FormItem>
                      <FormLabel>Creativity: {value}</FormLabel>
                      <FormControl>
                        <Slider
                          value={[value]}
                          onValueChange={(vals) => onChange(vals[0])}
                          max={1}
                          step={0.1}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="tone"
                  render={({ field: { value, onChange } }) => (
                    <FormItem>
                      <FormLabel>Tone: {value}</FormLabel>
                      <FormControl>
                        <Slider
                           value={[value]}
                           onValueChange={(vals) => onChange(vals[0])}
                          max={1}
                          step={0.1}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
              <Accordion type="single" collapsible>
                <AccordionItem value="extra-features">
                  <AccordionTrigger className="text-sm font-medium">
                    Extra Features
                  </AccordionTrigger>
                  <AccordionContent className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                    {extraFeatures.map((feature) => (
                      <FormField
                        key={feature.id}
                        control={form.control}
                        name={feature.id}
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="flex items-center gap-2">
                                <feature.icon className="h-4 w-4" />
                                {feature.label}
                              </FormLabel>
                            </div>
                          </FormItem>
                        )}
                      />
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Humanizing..." : "Humanize Text"}
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Output</CardTitle>
                <CardDescription>
                  Your humanized text will appear here.
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handleCopy} disabled={!activeContent || isPending}>
                  <Copy className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handleDownload} disabled={!activeContent || isPending}>
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs
                defaultValue="humanized"
                className="w-full"
                onValueChange={setActiveTab}
              >
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="humanized">Humanized</TabsTrigger>
                  <TabsTrigger value="simplified">Simplified</TabsTrigger>
                  <TabsTrigger value="professional">Professional</TabsTrigger>
                </TabsList>
                <div className="mt-4 min-h-[400px] rounded-md border bg-muted/50 p-4">
                  {isPending ? (
                     <div className="space-y-3">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-4/5" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                     </div>
                  ) : (
                    <>
                        <TabsContent value="humanized" className="mt-0">
                            {outputs.humanized || <OutputPlaceholder />}
                        </TabsContent>
                        <TabsContent value="simplified" className="mt-0">
                            {outputs.simplified || <OutputPlaceholder />}
                        </TabsContent>
                        <TabsContent value="professional" className="mt-0">
                            {outputs.professional || <OutputPlaceholder />}
                        </TabsContent>
                    </>
                  )}
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </form>
    </Form>
  );
}

function OutputPlaceholder() {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
            <Bot className="h-12 w-12 mb-4"/>
            <p className="text-sm">Your generated text will appear here once you humanize your input.</p>
        </div>
    )
}
