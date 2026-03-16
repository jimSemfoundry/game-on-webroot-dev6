import { useTranslation } from "react-i18next";
import { useBoundStore } from "@/store";
import { useCurrencyData } from "@/hooks/useCurrency";
import { ICurrentPromoList } from "@/types/double-or-nothing";
import { useTipsModal } from "@/contexts/ModalsProvider.tsx";
import { InnerBonusParams } from "@/sections/components/InnerComponents.tsx";
import { PromoOptionWrap } from "@/sections/components/PromoOptionWrap.tsx";

const getCashBonusText = (
  {
    bonus_rate
  }: any) => {
  const rate = Number(bonus_rate ?? 0);
  return (Number.isFinite(rate) ? rate : 0) * 100;
};

const getUpToBonusAmountText = (
  {
    currentPromo,
    depositType,
    depositFiat,
    depositCrypto,
    exchangeRates,
    convertCurrency,
    formatCurrency
  }: any) => {
  const rawRate = Number(currentPromo?.bonus_rate ?? 0);
  const rate = Number.isFinite(rawRate) ? rawRate : 0;

  const value =
    convertCurrency({
      amount: currentPromo?.max_deposit,
      fromCurrency: "USDT",
      toCurrency:
        depositType === "fiat"
          ? depositFiat?.currency?.currency
          : depositCrypto?.currency?.currency,
      exchangeRates
    }) || 0;

  const valueNum = depositType === "fiat" ? Math.ceil(value) : value;
  const amountValue = valueNum * rate;

  // if (Number.isInteger(amountValue)) {
  //   return amountValue.toString();
  // }

  // const amountValueNum = Math.trunc(amountValue * 100) / 100;

  // return depositType === "fiat"
  //   ? `${getCurrencySymbol(depositFiat?.currency?.currency)} ${amountValueNum}`
  //   :
  return formatCurrency({
    amount: amountValue,
    currency: depositType === "fiat" ? depositFiat?.currency?.currency : depositCrypto?.currency?.currency,
    showSymbol: true,
    showCode: false
  }).formatted;
};

export const EveryDayBonusExpand = ({ currentPromo }: { currentPromo: ICurrentPromoList }) => {
  const { t } = useTranslation();

  const { convertCurrency, exchangeRates, formatCurrency } = useCurrencyData();

  const { depositFiat, depositCrypto, depositType } = useBoundStore();

  const { openTipsModal } = useTipsModal();

  const _currentPromo = {
    ...currentPromo,
    bonus_rate: depositType === "fiat" ? currentPromo?.fiat_bonus_rate : currentPromo?.crypto_bonus_rate
  };

  return (
    <PromoOptionWrap
      icon={"/images/bonus/super-bonus.png"}
      title={t("bonus:super_sunday")}
      onClick={() => openTipsModal("sundaySuperBonus", _currentPromo)}
      extraNode={<>
        <InnerBonusParams className={"text-[12px] !py-1 !px-2"}>
          {t("bonus:cash_bonus_low",
            {
              value: getCashBonusText({
                bonus_rate: _currentPromo?.bonus_rate
              })
            })}
        </InnerBonusParams>
        <InnerBonusParams className={"text-[12px] !py-1 !px-2"}>
          {t("casino:upTo")} {
          getUpToBonusAmountText({
            currentPromo: _currentPromo,
            depositType,
            depositFiat,
            depositCrypto,
            exchangeRates,
            convertCurrency,
            formatCurrency
          })
        }
        </InnerBonusParams>
        <InnerBonusParams className={"text-[12px] !py-1 !px-2"}>1X</InnerBonusParams>
      </>}
    />
  );
};

