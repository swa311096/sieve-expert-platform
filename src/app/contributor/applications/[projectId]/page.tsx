"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import { AlertTriangle, ArrowLeft, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getProjectAssessmentQuestions,
  isProfileReadyForApplications,
} from "@/lib/assessments";
import { getProjectById } from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";

export default function ProjectAssessmentPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);
  const router = useRouter();
  const { applyToProject, profileCompletion } = usePrototype();
  const project = getProjectById(projectId);
  const questions = getProjectAssessmentQuestions(projectId);
  const profileReady = isProfileReadyForApplications(profileCompletion);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!project) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">Project not found.</p>
        <Link href="/contributor/applications">
          <Button className="mt-4">Back to Applications</Button>
        </Link>
      </div>
    );
  }

  const setAnswer = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const allRequiredAnswered = questions
    .filter((q) => q.required)
    .every((q) => answers[q.id]?.trim());

  const handleSubmit = () => {
    if (!profileReady || !allRequiredAnswered) return;
    applyToProject(projectId, answers);
    setSubmitted(true);
    setTimeout(() => router.push("/contributor/applications"), 1500);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="Project assessment"
        description={`Complete this short assessment to apply to ${project.name}.`}
        action={
          <Link href="/contributor/applications">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
        }
      />

      {!profileReady && (
        <Alert className="mb-6 border-amber-200 bg-amber-50">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-900">Complete your profile first</AlertTitle>
          <AlertDescription className="text-amber-800">
            Personal info, devices, languages, and resume are required before
            applying.{" "}
            <Link href="/contributor/profile" className="font-medium underline">
              Go to Profile
            </Link>
          </AlertDescription>
        </Alert>
      )}

      {submitted && (
        <Alert className="mb-6 border-emerald-200 bg-emerald-50">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <AlertTitle className="text-emerald-900">Application submitted</AlertTitle>
          <AlertDescription className="text-emerald-800">
            Your assessment was sent for review. Redirecting…
          </AlertDescription>
        </Alert>
      )}

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">{project.name}</CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground">Pay per session</p>
            <p className="font-medium">${project.payRate}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Language</p>
            <p className="font-medium">{project.languageRequirements}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Assessment questions</CardTitle>
          <CardDescription>
            Your answers help us match you to the right project track.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {questions.map((question) => (
            <div key={question.id} className="space-y-2">
              <Label htmlFor={question.id}>
                {question.label}
                {question.required && (
                  <span className="ml-1 text-red-500">*</span>
                )}
              </Label>

              {question.type === "textarea" && (
                <Textarea
                  id={question.id}
                  placeholder={question.placeholder}
                  value={answers[question.id] ?? ""}
                  onChange={(e) => setAnswer(question.id, e.target.value)}
                  rows={4}
                />
              )}

              {question.type === "text" && (
                <Input
                  id={question.id}
                  placeholder={question.placeholder}
                  value={answers[question.id] ?? ""}
                  onChange={(e) => setAnswer(question.id, e.target.value)}
                />
              )}

              {(question.type === "select" || question.type === "scale") && (
                <Select
                  value={answers[question.id] ?? ""}
                  onValueChange={(v) => {
                    if (v) setAnswer(question.id, v);
                  }}
                >
                  <SelectTrigger id={question.id}>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {question.options?.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          ))}

          <Button
            className="w-full"
            disabled={!profileReady || !allRequiredAnswered || submitted}
            onClick={handleSubmit}
          >
            Submit application
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
