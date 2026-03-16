import { parser } from "@/components/modal/UserFinanceModal/c/WithdrawMethodInfoAddModal.tsx";
import {
  InnerBannerContent, InnerBannerTitleV2,
  InnerBannerWrapper
} from "@/sections/casino/hero-banner/InnerComponents.tsx";
import {
  InnerBannerPerson
} from "@/sections/casino/hero-banner/InnerComponents.tsx";

export const BettingPartner = ({ content }: {
  content: string
}) => {
  const banner = parser(content);

  return (
    <InnerBannerWrapper>
      <InnerBannerContent>
        <InnerBannerTitleV2 banner={banner} />
      </InnerBannerContent>

      {/* 人物 */}
      <InnerBannerPerson src={banner?.picture} />

      {/* 品牌 */}
      <div className="absolute z-20 top-[90px] max-w-40 flex flex-col items-center gap-4 rtl:left-4">
        <img src={banner?.teamIcon} alt="" loading="lazy" decoding="async"
             className="max-w-[30px]" />
        <img src={banner?.partner} alt="" loading="lazy" decoding="async"
             className="max-h-[30px]" />
      </div>
    </InnerBannerWrapper>
  );
};



