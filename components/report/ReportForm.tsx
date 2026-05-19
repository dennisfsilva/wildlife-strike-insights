"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import {
  StepIndicator,
  WhenWhereStep,
  WhatYouSawStep,
  ImpactStep,
  ConditionsStep,
  Confirmation,
} from "@/components/report";
import type {
  WildlifeSize,
  FlightPhase,
  EffectType,
  SkyCondition,
} from "@/lib/types";

interface FormData {
  date: string;
  time: string;
  airport: string;
  flightPhase: FlightPhase | "";
  wildlifeSize: WildlifeSize | "";
  speciesIdentified: boolean | null;
  species: string;
  speciesOther: string;
  numberStruck: string;
  pilotWarned: boolean | null;
  effect: EffectType | "";
  damageObserved: "none" | "confirmed" | "";
  affectedParts: string[];
  estimatedCost: string;
  conditionsSky: SkyCondition | "";
  conditionsPrecipitation: string[];
  remarks: string;
  remainsVisible: boolean;
  altitude: string;
}

const initialFormData: FormData = {
  date: "",
  time: "",
  airport: "",
  flightPhase: "",
  wildlifeSize: "",
  speciesIdentified: null,
  species: "",
  speciesOther: "",
  numberStruck: "",
  pilotWarned: null,
  effect: "",
  damageObserved: "",
  affectedParts: [],
  estimatedCost: "",
  conditionsSky: "",
  conditionsPrecipitation: [],
  remarks: "",
  remainsVisible: false,
  altitude: "",
};

const TOTAL_STEPS = 4;

interface ReportFormProps {
  sizeRiskMultiplier: number;
  sizeDamageRates: Record<WildlifeSize, number>;
}

export function ReportForm({ sizeRiskMultiplier, sizeDamageRates }: ReportFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [formData, setFormData] = useState<FormData>(() => ({
    ...initialFormData,
    date: new Date().toISOString().split("T")[0] ?? "",
    time: new Date().toTimeString().slice(0, 5),
  }));

  const handleChange = (field: string, value: string | boolean | string[] | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 1:
        return !!(formData.date && formData.airport && formData.flightPhase);
      case 2:
        return !!formData.wildlifeSize;
      case 3:
        return !!(formData.pilotWarned !== null && formData.effect && formData.damageObserved);
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (!canProceed()) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setShowErrors(false);
      setStep(step - 1);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setStep(1);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <AppHeader
          title="Pilot Report"
          subtitle="Log a new strike observation"
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          }
        />
        <main className="mx-auto w-full max-w-lg flex-1 p-4">
          <Confirmation data={formData} onReset={handleReset} sizeDamageRates={sizeDamageRates} />
        </main>
        <AppFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader
        title="Pilot Report"
        subtitle="Log a new strike observation"
        action={
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">Cancel</Link>
          </Button>
        }
      />

      <main className="mx-auto w-full max-w-lg flex-1 p-4">
        <Card>
          <CardHeader>
            <CardTitle>Report Wildlife Strike</CardTitle>
            <CardDescription>* Required fields</CardDescription>
            <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />
          </CardHeader>

          <CardContent>
            {step === 1 && (
              <WhenWhereStep
                data={{
                  date: formData.date,
                  time: formData.time,
                  airport: formData.airport,
                  flightPhase: formData.flightPhase,
                }}
                onChange={handleChange}
              />
            )}
            {step === 2 && (
              <WhatYouSawStep
                data={{
                  wildlifeSize: formData.wildlifeSize,
                  speciesIdentified: formData.speciesIdentified,
                  species: formData.species,
                  speciesOther: formData.speciesOther,
                  numberStruck: formData.numberStruck,
                }}
                onChange={handleChange}
                sizeDamageRates={sizeDamageRates}
                sizeRiskMultiplier={sizeRiskMultiplier}
              />
            )}
            {step === 3 && (
              <ImpactStep
                data={{
                  pilotWarned: formData.pilotWarned,
                  effect: formData.effect,
                  damageObserved: formData.damageObserved,
                  affectedParts: formData.affectedParts,
                  estimatedCost: formData.estimatedCost,
                  remainsVisible: formData.remainsVisible,
                }}
                onChange={handleChange}
              />
            )}
            {step === 4 && (
              <ConditionsStep
                data={{
                  conditionsSky: formData.conditionsSky,
                  conditionsPrecipitation: formData.conditionsPrecipitation,
                  remarks: formData.remarks,
                  altitude: formData.altitude,
                }}
                onChange={handleChange}
              />
            )}
          </CardContent>

          <CardFooter className="flex-col gap-3 border-t pt-6">
            {showErrors && !canProceed() && (
              <p className="text-center text-sm text-destructive">
                Please complete all required fields
              </p>
            )}
            <div className="flex w-full items-center justify-between">
              <div>
                {step > 1 && (
                  <Button variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                )}
              </div>
              <Button onClick={handleNext} disabled={!canProceed()}>
                {step === TOTAL_STEPS ? "Submit Report" : "Next"}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </main>
      <AppFooter />
    </div>
  );
}
