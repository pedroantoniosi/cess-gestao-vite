import type { ReactNode } from "react";

export interface ContentSwitcherItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface ContentSwitcherProps {
  items: ContentSwitcherItem[];
  defaultActive?: string;
}
