export type TabItem<T extends string> = {
  id: number;
  name: string;
  variant: T;
}

export type TabVariant = 'recommend' | 'follow' | 'popular' ;