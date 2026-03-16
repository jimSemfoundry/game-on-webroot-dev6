import { useBonusWallet } from "@/query/dollars.ts";
import { EBonus } from "@/components/modal/bonus-wallet/components.tsx";
import { PropsWithChildren } from "react";
import { useCurrentUser } from "@/hooks/api/useAuth.ts";
import { DollarsBonus } from "@/sections/components/DollarsBonus.tsx";

export const SpecialOffersGuard = ({ children, opposition = false }: PropsWithChildren<{ opposition?: boolean }>) => {
  const user: any = useCurrentUser();

  // 彩金钱包数据
  const { data: bonusWallet } = useBonusWallet();

  const have_bonus = bonusWallet?.data;
  const total_records = bonusWallet?.total_records;
  const bonus_wallet_name = user?.data?.status?.bonus_wallet_name;

  const isDollars = bonus_wallet_name?.includes(EBonus.MINI) || bonus_wallet_name?.includes(EBonus.MEGA);
  const showDollars = isDollars && !have_bonus && total_records === 0;

  if (opposition) return showDollars ? null : children;
  return showDollars ? <DollarsBonus /> : children;
};