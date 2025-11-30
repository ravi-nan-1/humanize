
"use client";

import { useState, useTransition, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { humanizeAll, writeEmailAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from 'next/navigation';
import { translations } from "@/lib/translations";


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
import { Input } from "@/components/ui/input";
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
  Mail,
} from "lucide-react";

const humanizerFormSchema = z.object({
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
  language: z.string().default('en'),
});

const emailFormSchema = z.object({
    topic: z.string().min(1, { message: "Topic is required." }),
    recipient: z.string().min(1, { message: "Recipient is required." }),
    tone: z.enum(['Professional', 'Casual', 'Friendly', 'Formal']).default('Professional'),
    language: z.string().default('en'),
});

type HumanizerFormValues = z.infer<typeof humanizerFormSchema>;
type EmailFormValues = z.infer<typeof emailFormSchema>;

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

const emailToneOptions = ['Professional', 'Casual', 'Friendly', 'Formal'] as const;

const extraFeatures = [
    { id: 'removeAITone', labelKey: 'removeAITone', icon: BrainCircuit },
    { id: 'creativeEnhancement', labelKey: 'creativeEnhancement', icon: Sparkles },
    { id: 'simplifyComplexText', labelKey: 'simplifyComplexText', icon: Book },
    { id: 'professionalRewrite', labelKey: 'professionalRewrite', icon: Briefcase },
    { id: 'seoRewrite', labelKey: 'seoRewrite', icon: Globe },
    { id: 'grammarCheck', labelKey: 'grammarCheck', icon: SpellCheck },
    { id: 'toneAdjustment', labelKey: 'toneAdjustment', icon: Smile },
    { id: 'sentenceBySentence', labelKey: 'sentenceBySentence', icon: Split },
    { id: 'paraphrasedVersions', labelKey: 'paraphrasedVersions', icon: Repeat },
    { id: 'multipleVariations', labelKey: 'multipleVariations', icon: CopyPlus },
] as const;

export function HumanizerForm() {
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const searchParams = useSearchParams();
    const [outputs, setOutputs] = useState({
      humanized: "",
      simplified: "",
      professional: "",
      email: "",
    });
    const [activeOutputTab, setActiveOutputTab] = useState("humanized");
    const [activeFeatureTab, setActiveFeatureTab] = useState("humanizer");

    const lang = searchParams.get('lang') || 'en';
    const t = translations[lang]?.humanizerForm || translations['en'].humanizerForm;
  
    const humanizerForm = useForm<HumanizerFormValues>({
      resolver: zodResolver(humanizerFormSchema),
      defaultValues: {
        text: "",
        style: "Ultra Humanized",
        creativity: 0.7,
        tone: 0.5,
        length: "same",
        sentenceBySentence: false,
        grammarCheck: false,
        toneAdjustment: false,
        lengthAdjustment: false,
        removeAITone: false,
        creativeEnhancement: false,
        simplifyComplexText: false,
        professionalRewrite: false,
        seoRewrite: false,
        paraphrasedVersions: false,
        multipleVariations: false,
        language: lang,
      },
    });

    const emailForm = useForm<EmailFormValues>({
        resolver: zodResolver(emailFormSchema),
        defaultValues: {
            topic: "",
            recipient: "",
            tone: "Professional",
            language: lang,
        },
    });

    useEffect(() => {
        humanizerForm.setValue('language', lang);
        emailForm.setValue('language', lang);
    }, [lang, humanizerForm, emailForm]);
  
    const onHumanizerSubmit = (values: HumanizerFormValues) => {
      startTransition(async () => {
        setOutputs({ humanized: "", simplified: "", professional: "", email: "" });
        const result = await humanizeAll(values);
  
        if (result.error) {
          toast({
            variant: "destructive",
            title: "An error occurred",
            description: result.error,
          });
          setOutputs({ humanized: '', simplified: '', professional: '', email: '' });
        } else {
          setOutputs(prev => ({
            ...prev,
            humanized: result.humanized,
            simplified: result.simplified,
            professional: result.professional,
          }));
          setActiveOutputTab('humanized');
        }
      });
    };

    const onEmailSubmit = (values: EmailFormValues) => {
        startTransition(async () => {
          setOutputs(prev => ({ ...prev, email: "" }));
          const result = await writeEmailAction(values);
    
          if (result.error) {
            toast({
              variant: "destructive",
              title: "An error occurred",
              description: result.error,
            });
          } else {
            setOutputs(prev => ({
              ...prev,
              email: result.emailContent || "",
            }));
          }
        });
      };
  
    const activeContent = activeFeatureTab === 'email' ? outputs.email : outputs[activeOutputTab as keyof Omit<typeof outputs, 'email'>] || "";
  
    const handleCopy = () => {
      if (!activeContent) return;
      navigator.clipboard.writeText(activeContent);
      toast({ title: t.copied });
    };
  
    const handleDownload = () => {
      if (!activeContent) return;
      const blob = new Blob([activeContent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${activeOutputTab}_output.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };
  
    return (
        <div className="grid gap-8 lg:grid-cols-2">
            <Card className="flex flex-col">
                <Tabs defaultValue="humanizer" onValueChange={setActiveFeatureTab} className="w-full">
                    <CardHeader>
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="humanizer">{t.humanizerTab}</TabsTrigger>
                            <TabsTrigger value="email">{t.emailTab}</TabsTrigger>
                        </TabsList>
                    </CardHeader>
                    <TabsContent value="humanizer">
                        <Form {...humanizerForm}>
                            <form onSubmit={humanizerForm.handleSubmit(onHumanizerSubmit)}>
                                <CardContent className="flex flex-1 flex-col gap-4">
                                <FormField
                                    control={humanizerForm.control}
                                    name="text"
                                    render={({ field }) => (
                                    <FormItem className="flex flex-1 flex-col">
                                        <FormLabel>{t.yourText}</FormLabel>
                                        <FormControl>
                                        <Textarea
                                            placeholder={t.humanizerPlaceholder}
                                            className="flex-1 resize-none min-h-[150px]"
                                            {...field}
                                        />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField
                                    control={humanizerForm.control}
                                    name="style"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>{t.style}</FormLabel>
                                        <Select
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                        >
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t.selectStyle} />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                            {styleOptions.map((style) => (
                                                <SelectItem key={style} value={style}>
                                                 {t.styleOptions[style as keyof typeof t.styleOptions]}
                                                </SelectItem>
                                            ))}
                                            </SelectContent>
                                        </Select>
                                        </FormItem>
                                    )}
                                    />
                                    <FormField
                                        control={humanizerForm.control}
                                        name="length"
                                        render={({ field }) => (
                                            <FormItem className="space-y-3">
                                            <FormLabel>{t.length}</FormLabel>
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
                                                    <FormLabel className="font-normal">{t.lengthOptions.shorter}</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl>
                                                    <RadioGroupItem value="same" />
                                                    </FormControl>
                                                    <FormLabel className="font-normal">{t.lengthOptions.same}</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl>
                                                    <RadioGroupItem value="longer" />
                                                    </FormControl>
                                                    <FormLabel className="font-normal">{t.lengthOptions.longer}</FormLabel>
                                                </FormItem>
                                                </RadioGroup>
                                            </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                </div>
                    
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField
                                    control={humanizerForm.control}
                                    name="creativity"
                                    render={({ field: { value, onChange } }) => (
                                        <FormItem>
                                        <FormLabel>{t.creativity}: {value}</FormLabel>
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
                                    control={humanizerForm.control}
                                    name="tone"
                                    render={({ field: { value, onChange } }) => (
                                        <FormItem>
                                        <FormLabel>{t.tone}: {value}</FormLabel>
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
                                        {t.extraFeatures}
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                                        {extraFeatures.map((feature) => (
                                        <FormField
                                            key={feature.id}
                                            control={humanizerForm.control}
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
                                                    {t.extraFeaturesOptions[feature.labelKey as keyof typeof t.extraFeaturesOptions]}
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
                                        {isPending ? t.humanizing : t.humanizeText}
                                    </Button>
                                </CardFooter>
                            </form>
                        </Form>
                    </TabsContent>
                    <TabsContent value="email">
                        <Form {...emailForm}>
                            <form onSubmit={emailForm.handleSubmit(onEmailSubmit)}>
                                <CardContent className="flex flex-1 flex-col gap-4">
                                    <FormField
                                        control={emailForm.control}
                                        name="topic"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{t.email.topic}</FormLabel>
                                                <FormControl>
                                                    <Input placeholder={t.email.topicPlaceholder} {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={emailForm.control}
                                        name="recipient"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{t.email.recipient}</FormLabel>
                                                <FormControl>
                                                    <Input placeholder={t.email.recipientPlaceholder} {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={emailForm.control}
                                        name="tone"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>{t.tone}</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder={t.email.selectTone} />
                                                </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                {emailToneOptions.map((tone) => (
                                                    <SelectItem key={tone} value={tone}>
                                                     {t.email.toneOptions[tone as keyof typeof t.email.toneOptions]}
                                                    </SelectItem>
                                                ))}
                                                </SelectContent>
                                            </Select>
                                            </FormItem>
                                        )}
                                        />
                                </CardContent>
                                <CardFooter>
                                    <Button type="submit" className="w-full" disabled={isPending}>
                                        {isPending ? t.email.writing : t.email.writeEmail}
                                    </Button>
                                </CardFooter>
                            </form>
                        </Form>
                    </TabsContent>
                </Tabs>
            </Card>
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline">{t.output.title}</CardTitle>
                    <CardDescription>
                    {t.output.description}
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
                {activeFeatureTab === 'humanizer' ? (
                    <Tabs
                        value={activeOutputTab}
                        defaultValue="humanized"
                        className="w-full"
                        onValueChange={setActiveOutputTab}
                    >
                        <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="humanized">{t.output.tabs.humanized}</TabsTrigger>
                        <TabsTrigger value="simplified">{t.output.tabs.simplified}</TabsTrigger>
                        <TabsTrigger value="professional">{t.output.tabs.professional}</TabsTrigger>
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
                                    {outputs.humanized || <OutputPlaceholder type="humanizer" text={t.output.placeholder.humanizer}/>}
                                </TabsContent>
                                <TabsContent value="simplified" className="mt-0">
                                    {outputs.simplified || <OutputPlaceholder type="humanizer" text={t.output.placeholder.humanizer} />}
                                </TabsContent>
                                <TabsContent value="professional" className="mt-0">
                                    {outputs.professional || <OutputPlaceholder type="humanizer" text={t.output.placeholder.humanizer} />}
                                </TabsContent>
                            </>
                        )}
                        </div>
                    </Tabs>
                ) : (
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
                           outputs.email || <OutputPlaceholder type="email" text={t.output.placeholder.email} />
                        )}
                    </div>
                )}
                </CardContent>
            </Card>
        </div>
    );
  }
  
  function OutputPlaceholder({ type, text }: { type: 'humanizer' | 'email', text: string }) {
      if (type === 'email') {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                <Mail className="h-12 w-12 mb-4"/>
                <p className="text-sm">{text}</p>
            </div>
        )
      }
      return (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
              <Bot className="h-12 w-12 mb-4"/>
              <p className="text-sm">{text}</p>
          </div>
      )
  }
