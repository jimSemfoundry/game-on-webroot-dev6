import { useTranslation } from "react-i18next";
import { useCurrencyData } from "@/hooks/useCurrency";
import { PromoOptionEntry } from "@/sections/components/PromoOptionEntry.tsx";
import { InnerBonusParams } from "@/sections/components/InnerComponents.tsx";
import { BONUS_WALLET_INFO_MAP, TBonus } from "@/components/modal/bonus-wallet/components.tsx";
import { useBonusConfigList, useCurrentUser } from "@/hooks/api/useAuth.ts";
import { parser } from "@/components/modal/UserFinanceModal/c/WithdrawMethodInfoAddModal.tsx";
import { Decimal } from "decimal.js";

export const DollarsBonus = () => {
  const user: any = useCurrentUser();

  const { t } = useTranslation();

  const { convertCurrency, exchangeRates, formatCurrency } = useCurrencyData();

  // 彩金活动配置列表
  const { data: bonusConfig } = useBonusConfigList();

  const bonus_wallet_name = user?.data?.status?.bonus_wallet_name;

  const target_bonus = parser((bonusConfig?.data ?? []).find((bonus: Record<string, any>) => bonus?.name.includes(bonus_wallet_name))?.extra_data);

  const target_currency = (user?.currency_fiat ?? "USD");

  return (
    <PromoOptionEntry
      icon={'/images/dollars/bonus.png'}
      title={t(BONUS_WALLET_INFO_MAP[target_bonus?.type as TBonus]?.title)}
      extraNode={<>
        <InnerBonusParams>
          {t(BONUS_WALLET_INFO_MAP[target_bonus?.type as TBonus]?.subTitle, {
            value: Decimal(target_bonus?.bonus_rate || 0).times(100).toFixed(0) + "%",
            amount: Number(target_bonus?.bonus_value) >= 0 ? formatCurrency({
              amount: convertCurrency({
                amount: target_bonus?.bonus_value || 0,
                fromCurrency: "USDT",
                toCurrency: target_currency,
                exchangeRates
              }),
              currency: target_currency,
              showSymbol: true, showCode: false
            }).formatted : ""
          })}
        </InnerBonusParams>
      </>}
    />
  );
};

