import type { ReactNode } from "react";

export type ChallengeDemo = {
  id: number;
  title: string;
  description?: string;
  render: () => ReactNode;
};

export function getChallengeDemo(id: number, title: string): ChallengeDemo {
  return {
    id,
    title,
    render: () => null
  };
}

