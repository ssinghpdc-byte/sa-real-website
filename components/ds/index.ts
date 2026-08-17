/**
 * Barrel export for the ported Sandeep Real Estate Design System components.
 * Source: Claude Design project 736a4f38-a3bb-4d16-988c-9c0afb2ccfa0.
 * That project's own lint rules forbid importing component internals
 * directly ("Import design-system components from 'index.js', not
 * component internals.") — this file is the equivalent for this repo.
 */

export { Button } from "./Button";
export type { ButtonProps, ButtonVariant, ButtonSize, ButtonType } from "./Button";

export { Input } from "./Input";
export type { InputProps } from "./Input";

export { Select } from "./Select";
export type { SelectProps, SelectOption } from "./Select";

export { Card } from "./Card";
export type { CardProps, CardSurface, CardRadius } from "./Card";

export { StatCard } from "./StatCard";
export type { StatCardProps } from "./StatCard";

export { CapabilityCard } from "./CapabilityCard";
export type { CapabilityCardProps } from "./CapabilityCard";

export { DarkFeatureBand } from "./DarkFeatureBand";
export type { DarkFeatureBandProps, DarkFeatureBandTone } from "./DarkFeatureBand";

export { TrustLogoStrip } from "./TrustLogoStrip";
export type { TrustLogoStripProps, TrustLogoStripLogo } from "./TrustLogoStrip";
