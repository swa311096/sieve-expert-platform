"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Upload } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { usePrototype } from "@/lib/prototype-context";
import type { ProfileCompletion } from "@/lib/types";
import { formatDateTime } from "@/lib/status-utils";

const sections: {
  id: keyof ProfileCompletion;
  label: string;
}[] = [
  { id: "personal", label: "Personal Information" },
  { id: "devices", label: "Devices" },
  { id: "payment", label: "Payment" },
  { id: "languages", label: "Languages" },
  { id: "resumes", label: "Resumes" },
];

export default function ProfilePage() {
  const {
    profile,
    profileCompletion,
    updateProfile,
    markProfileSectionComplete,
  } = usePrototype();
  const [active, setActive] = useState<keyof ProfileCompletion>("personal");

  const savePayment = () => {
    updateProfile({
      payment: {
        method: "Direct deposit",
        accountLabel: "Checking ···4821",
      },
    });
    markProfileSectionComplete("payment", true);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Profile"
        description="This information is saved to your profile and reused for future applications."
      />

      <div className="mb-6 flex flex-wrap gap-2 border-b pb-2">
        {sections.map((section) => {
          const complete = profileCompletion[section.id];
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => setActive(section.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active === section.id
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {complete ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <Circle className="h-4 w-4" />
              )}
              {section.label}
            </button>
          );
        })}
      </div>

      {active === "personal" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Personal Information</CardTitle>
            <CardDescription>
              This information will be saved to your profile and reused for
              future applications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={profile.email} disabled />
              <p className="text-xs text-muted-foreground">
                This email is from your account and cannot be changed here.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>
                  First Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  value={profile.firstName}
                  onChange={(e) =>
                    updateProfile({ firstName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>
                  Last Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  value={profile.lastName}
                  onChange={(e) => updateProfile({ lastName: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>
                Date of Birth <span className="text-red-500">*</span>
              </Label>
              <Input
                type="date"
                value={profile.dateOfBirth}
                onChange={(e) =>
                  updateProfile({ dateOfBirth: e.target.value })
                }
              />
              <p className="text-xs text-muted-foreground">
                You must be at least 18 years old to participate.
              </p>
            </div>
            <div className="space-y-2">
              <Label>
                Country <span className="text-red-500">*</span>
              </Label>
              <Select
                value={profile.country}
                onValueChange={(v) => {
                  if (v) updateProfile({ country: v });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="United States">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                  <SelectItem value="India">India</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input value={profile.phone} disabled />
              <p className="text-xs text-muted-foreground">
                This phone number is from your account and cannot be changed
                here.
              </p>
            </div>
            <Button
              onClick={() => markProfileSectionComplete("personal", true)}
            >
              Save personal information
            </Button>
          </CardContent>
        </Card>
      )}

      {active === "devices" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Devices</CardTitle>
            <CardDescription>
              Confirm the camera, microphone, and internet you&apos;ll use for
              recording.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-slate-50 p-4 text-sm">
              <p className="font-medium">Last device check</p>
              <p className="mt-2 text-muted-foreground">
                Camera: {profile.devices.camera}
              </p>
              <p className="text-muted-foreground">
                Microphone: {profile.devices.microphone}
              </p>
              <p className="text-muted-foreground">
                Upload speed: {profile.devices.internetSpeed}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Tested {formatDateTime(profile.devices.testedAt)}
              </p>
            </div>
            <Button
              onClick={() => markProfileSectionComplete("devices", true)}
            >
              Run device check again
            </Button>
          </CardContent>
        </Card>
      )}

      {active === "payment" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Payment</CardTitle>
            <CardDescription>
              Add payout details so you can get paid after sessions are
              approved.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.payment ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm">
                <p className="font-medium text-emerald-900">Payment method saved</p>
                <p className="mt-1 text-emerald-800">
                  {profile.payment.method} — {profile.payment.accountLabel}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Payout method</Label>
                  <Select defaultValue="direct-deposit">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="direct-deposit">
                        Direct deposit
                      </SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Account number (mock)</Label>
                  <Input placeholder="····4821" />
                </div>
              </div>
            )}
            <Button onClick={savePayment}>
              {profile.payment ? "Update payment method" : "Save payment method"}
            </Button>
          </CardContent>
        </Card>
      )}

      {active === "languages" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Languages</CardTitle>
            <CardDescription>
              Languages and accents you can use in recording sessions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.languages.map((lang) => (
              <div
                key={lang.language}
                className="flex items-center justify-between rounded-lg border p-3 text-sm"
              >
                <div>
                  <p className="font-medium">{lang.language}</p>
                  <p className="text-muted-foreground">
                    {lang.proficiency}
                    {lang.accent ? ` · ${lang.accent}` : ""}
                    {lang.native ? " · Native" : ""}
                  </p>
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => markProfileSectionComplete("languages", true)}
            >
              Add language
            </Button>
          </CardContent>
        </Card>
      )}

      {active === "resumes" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Resumes</CardTitle>
            <CardDescription>
              Upload a resume or background document for project applications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.resumes.map((resume) => (
              <div
                key={resume.id}
                className="flex items-center justify-between rounded-lg border p-3 text-sm"
              >
                <div>
                  <p className="font-medium">{resume.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Uploaded {formatDateTime(resume.uploadedAt)}
                  </p>
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => markProfileSectionComplete("resumes", true)}
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload resume
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
