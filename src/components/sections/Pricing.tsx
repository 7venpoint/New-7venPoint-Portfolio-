import { Check, Star } from "lucide-react";
import { NIGERIAN_PRICING, PricingPlan } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function Pricing() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            <span>Transparent Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Flexible plans tailored for the Nigerian market, from startups to enterprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {NIGERIAN_PRICING.map((plan: PricingPlan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-8 rounded-2xl border bg-card shadow-sm transition-all hover:shadow-md ${
                plan.popular ? "border-primary ring-1 ring-primary" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2 text-white">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  {plan.period ? (
                    <span className="text-muted-foreground font-normal text-sm">{plan.period}</span>
                  ) : (
                    plan.name.toLowerCase().includes("app") && <span className="text-muted-foreground text-sm">starting</span>
                  )}
                </div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed min-h-[40px]">
                  {plan.description}
                </p>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="mt-1 bg-primary/10 rounded-full p-1 text-primary shrink-0">
                      <Check size={12} />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan.popular ? "default" : "outline"}
                className="w-full"
                onClick={() => window.location.href = "/contact"}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>* Prices are subject to project requirements. Flexible payment plans available.</p>
        </div>
      </div>
    </section>
  );
}