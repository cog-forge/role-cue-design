// RoleCue components: window.RoleCue (React 18, classic script). Types are documentation.
import type { ReactNode, ChangeEventHandler } from 'react';
/** A Lucide icon name shipped in the bundle, or your own node. */
export type IconProp = 'plus' | 'check' | 'clock' | 'x' | 'alert' | 'arrow' | 'up' | 'down' | 'minus' | 'mic' | 'briefcase' | 'file' | 'users' | 'gauge' | 'coins' | 'calendar' | 'target' | 'user' | 'history' | 'trash' | ReactNode;
export type Tone = 'brand' | 'sky' | 'mint' | 'peach' | 'lilac' | 'sun' | 'rose' | 'teal' | 'hero';
export interface Action { label: string; onClick?: () => void; variant?: ButtonProps['variant'] }
export interface ButtonProps { variant?: 'primary' | 'outline' | 'secondary' | 'ghost' | 'destructive'; size?: 'sm' | 'md' | 'lg'; block?: boolean; icon?: IconProp; iconEnd?: IconProp; disabled?: boolean; type?: 'button' | 'submit' | 'reset'; onClick?: () => void; className?: string; children?: ReactNode; 'aria-label'?: string }
export interface HeroCardProps { heading: string; title: string; description?: string; chip?: string; deadline?: string; icon?: IconProp; action?: Action; /** Cue sits on the lower edge beside the button. */ cue?: CueMood }
export interface StatCardProps { label: string; /** Already formatted for the locale; null shows a dash. */ value: string | null; icon: IconProp; tone?: Tone; direction?: 'up' | 'down' | 'same'; change?: string; comparison?: string }
export interface ScoreCardProps { score: number | null; label?: string; outcome?: string; outcomeKind?: StatusBadgeProps['kind']; note?: string; metrics?: { name: string; score: number }[]; /** Locale of the default number format; vi-VN if left out. */ locale?: string; format?: (n: number) => string }
export interface IconTileProps { icon: IconProp; tone?: Tone; size?: 'sm' | 'md' | 'lg' | 'xl' }
export interface StatusBadgeProps { kind?: 'info' | 'waiting' | 'action' | 'positive' | 'negative' | 'neutral'; icon?: IconProp; className?: string; children?: ReactNode }
export interface SegmentedTabsProps { label: string; tabs: { value: string; label: string }[]; value?: string; defaultValue?: string; onChange?: (value: string) => void }
export interface FieldProps { id: string; label: string; hint?: string; error?: string; placeholder?: string; type?: string; defaultValue?: string; disabled?: boolean; onChange?: ChangeEventHandler<HTMLInputElement> }
export interface DataTableProps { label: string; columns: { id: string; header: string; numeric?: boolean; cell?: (row: any) => ReactNode }[]; rows: Record<string, any>[] }
export type CueMood = 'hello' | 'happy' | 'cheer' | 'proud' | 'think' | 'wow' | 'sad' | 'sleep' | 'listen' | 'note';
export interface CueProps { mood?: CueMood; /** Width in px, 144 if left out. */ size?: number; /** Only when no text beside it says the same. */ label?: string; className?: string }
export interface ToastProps { kind?: 'success' | 'error' | 'info' | 'warning'; title: string; description: string; mood?: CueMood }
export interface SidebarNavProps { label: string; items: { value: string; label: string; icon: IconProp; group?: string; href?: string }[]; value?: string; defaultValue?: string; onChange?: (value: string) => void }
export interface EmptyStateProps { title: string; description?: string; /** Cue, for a whole page. */ cue?: CueMood; /** An icon instead of Cue, inside a card. */ icon?: IconProp; action?: Action }
export declare function Button(props: ButtonProps): JSX.Element;
export declare function HeroCard(props: HeroCardProps): JSX.Element;
export declare function StatCard(props: StatCardProps): JSX.Element;
export declare function ScoreCard(props: ScoreCardProps): JSX.Element;
export declare function IconTile(props: IconTileProps): JSX.Element;
export declare function StatusBadge(props: StatusBadgeProps): JSX.Element;
export declare function SegmentedTabs(props: SegmentedTabsProps): JSX.Element;
export declare function Field(props: FieldProps): JSX.Element;
export declare function DataTable(props: DataTableProps): JSX.Element;
export declare function EmptyState(props: EmptyStateProps): JSX.Element;
export declare function Cue(props: CueProps): JSX.Element;
export declare function Toast(props: ToastProps): JSX.Element;
export declare function SidebarNav(props: SidebarNavProps): JSX.Element;
