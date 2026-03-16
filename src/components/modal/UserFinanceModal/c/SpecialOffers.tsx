import { useTranslation } from "react-i18next";
import { BannerListForPc } from "@/sections/bonus/specialOffers/BannerList.tsx";
import { useGetPromoByPage } from "@/query/promo.tsx";
import { useFinanceModal, useModals } from "@/contexts/ModalsProvider.tsx";
import { useBonusWallet } from "@/query/dollars.ts";
import { useAuth } from "@/contexts/AuthContext.tsx";
import { EBonus } from "@/components/modal/bonus-wallet/components.tsx";
import { Expand } from "@/components/icons/Expand.tsx";
import { EveryDayBonus } from "@/sections/components/EveryDayBonus.tsx";
import { InnerDisplayContent } from "@/components/modal/UserFinanceModal/c/WithdrawMethodInfoAdd.tsx";
import { LimitOfferBonus } from "@/sections/components/LimitOfferBonus.tsx";
import { DoubleBonus } from "@/sections/components/DoubleBonus.tsx";
import { SPECIAL_OFFER_DEPOSIT_SET } from "@/components/modal/UserFinanceModal/c/InnerComponents.tsx";

// 废弃
export const SpecialOffersPC = () => {
  const { t } = useTranslation();
  const { isUserFinanceOpen } = useFinanceModal();
  const { currentPromo, total } = useGetPromoByPage(isUserFinanceOpen);
  const { openSpecialOffersModal } = useModals();

  const { status } = useAuth();

  // 彩金钱包数据
  const { data: bonusWallet } = useBonusWallet();

  // 彩金活动
  const mini_bonus = bonusWallet?.data?.bonus_wallet_name?.includes(EBonus.MINI);
  const mega_bonus = bonusWallet?.data?.bonus_wallet_name?.includes(EBonus.MEGA);
  const deposit_times = status?.deposit_times === 1;

  return ((!mini_bonus && !mega_bonus) || ((mini_bonus || mega_bonus) && deposit_times)) && (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <div className="flex items-center gap-2">
          <p className="text-sm leading-3 text-base">{t("finance:specialOffers")}</p>
          <span
            className="indicator-item badge badge-primary z-11 rounded-sm p-0 font-bold h-5 w-5 text-xs">{total}</span>
        </div>
        <button
          className={"btn btn-square bg-base-200"}
          onClick={() => openSpecialOffersModal()}>
          <Expand />
        </button>
      </div>
      <div className="border border-primary rounded-lg">
        <BannerListForPc currentPromo={currentPromo} />
      </div>
    </div>
  );
};

export const SpecialOffersH5 = () => {
  const { t } = useTranslation();

  const { status } = useAuth();

  const { isUserFinanceOpen } = useFinanceModal();

  const { currentPromo, total } = useGetPromoByPage(isUserFinanceOpen);

  // 彩金钱包数据
  const { data: bonusWallet } = useBonusWallet();

  // 彩金活动
  const mini_bonus = bonusWallet?.data?.bonus_wallet_name?.includes(EBonus.MINI);
  const mega_bonus = bonusWallet?.data?.bonus_wallet_name?.includes(EBonus.MEGA);
  const deposit_times = status?.deposit_times === 1;

  return ((!mini_bonus && !mega_bonus) || ((mini_bonus || mega_bonus) && deposit_times)) ? (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <p className="text-[12px] font-semibold text-base-content/50">{t("finance:specialOffers")}</p>
        <span
          className="indicator-item badge badge-soft rounded-sm p-0 font-extrabold h-4 w-4 text-[12px]">{total}</span>
      </div>

      <InnerDisplayContent show={currentPromo?.promo_code === "special_offer_don_deposit"}>
        <DoubleBonus currentPromo={currentPromo} />
      </InnerDisplayContent>

      <InnerDisplayContent show={currentPromo?.promo_code === "special_offer_sunday"}>
        <EveryDayBonus currentPromo={currentPromo} />
      </InnerDisplayContent>

      <InnerDisplayContent
        show={SPECIAL_OFFER_DEPOSIT_SET.has(currentPromo?.promo_code)}>
        <LimitOfferBonus currentPromo={currentPromo} />
      </InnerDisplayContent>
    </div>
  ) : null;
};