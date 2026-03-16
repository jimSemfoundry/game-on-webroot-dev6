import { useMemo } from "react";
import { parser } from "@/components/modal/UserFinanceModal/c/WithdrawMethodInfoAddModal.tsx";
import {
  InnerBannerButtonV2,
  InnerBannerContent, InnerBannerTitleV2,
  InnerBannerWrapper, useNavigateGuard
} from "@/sections/casino/hero-banner/InnerComponents.tsx";
import {
  InnerBannerPerson
} from "@/sections/casino/hero-banner/InnerComponents.tsx";
import { useFinanceModal } from "@/contexts/ModalsProvider.tsx";
import { randomString } from "@/components/modal/UserFinanceModal/helper.ts";
import { useTranslation } from "react-i18next";

export const Welcome = ({ content }: {
  content: string
}) => {
  const { t } = useTranslation(["common", "banner", "bonus"]);

  const { navigateCallback } = useNavigateGuard();

  const { openUserFinanceModalWithTab } = useFinanceModal();

  const banner = useMemo(() => parser(content), [content]);

  return (
    <InnerBannerWrapper>
      <InnerBannerContent>
        <InnerBannerTitleV2 banner={banner} percent={(banner?.percent || 0) * 100 + "%"} />

        <InnerBannerButtonV2 text={t(`banner:DEPOSIT_NOW`)} onClick={() => {
          navigateCallback(() => {
            // 打开存款窗口
            openUserFinanceModalWithTab(`deposit_${randomString()}`);
          }, true);
        }} />
      </InnerBannerContent>

      {/* 人物 */}
      <InnerBannerPerson src={banner?.picture} />
    </InnerBannerWrapper>
  );
};



