import { useDisplayCurrencyFormatter } from "@/contexts/DisplayCurrencyContext";
import { useAuth } from "@/contexts/AuthContext";
import { useUserClaimBonus } from "@/hooks/api/useAuth";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useMemo, useState } from "react";
// import { BonusCollectorCard } from "./collector";
import { BonusDetailsModal } from "@/sections/bonus/shared";

interface BonusHeroProps {
  type?: "totalBonus" | "achievementBonus";
  disabled?: boolean;
  totalBonusClaimed?: number; // 可选，用作fallback
}

const rewardsNotRequireStatistics = new Set([
  "don", "conquest", "bonus_manual"
]);

const bonusHeroImage = import.meta.env.VITE_BONUS_HERO_IMAGE || "/images/illustrations/b12dd722cafd02781363b2dbaaf5c18afa9be2d3.png";

export function Hero({ disabled, totalBonusClaimed = 0 }: BonusHeroProps) {
  const { t } = useTranslation("bonus");

  const { formatWithConversion } = useDisplayCurrencyFormatter();

  const { isInitialized, isAuthenticated } = useAuth();

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // 获取用户的奖励详情数据
  const { data: claimBonusData, isLoading } = useUserClaimBonus();

  // 优化的loading状态：未初始化或数据加载中时显示骨架屏
  const loading = isAuthenticated && (!isInitialized || isLoading);

  // 计算总的已领取奖励金额（所有 bonus 的 sum 总和，统一转换为用户显示货币）
  const calculatedTotalClaimed = useMemo(() => {
    if (!claimBonusData?.data?.data || !Array.isArray(claimBonusData.data.data)) {
      return totalBonusClaimed;
    }

    // 将所有 bonus 的 sum 值累加，转换为 USDT（作为基准货币）
    return claimBonusData.data.data.reduce((acc: number, item: any) => {
      if (rewardsNotRequireStatistics.has(item.item)) return acc; // 不符合 => 跳过
      // 这里假设后端已经统一转换为 USDT，如果不同货币需要转换，可以使用 convertToUSD
      return acc + (parseFloat(item.sum) || 0);
    }, 0);
  }, [claimBonusData?.data?.data, totalBonusClaimed]);

  return (
    <div
      className="flex flex-col gap-4 rounded-box m-5 sm:px-12 relative overflow-hidden bg-base-200 sm:min-h-[385px] sm:rounded-box sm:justify-center select-none">
      <div className="flex flex-col">
        <div className="flex items-center gap-4 w-full">
          <div className="h-[158px] sm:h-auto flex justify-center flex-col p-3 gap-1 sm:gap-2">
            {(isAuthenticated && !disabled) && (<>
              <p className="text-sm sm:text-xl font-semibold text-base-content/50">
                <span className="block sm:inline">{t("bonus:lifetime_bonus")}</span>
                <span className="block sm:inline">{t("bonus:claimed")}</span>
              </p>
              <p className="text-2xl sm:text-5xl text-base-content font-bold z-10">
                {loading ? ('0.00') : (
                  formatWithConversion(calculatedTotalClaimed, "USDT", {
                    showSymbol: true,
                    showCode: false
                  }).formatted
                )}
              </p>
              <button
                className="font-semibold text-base-content/50 flex items-center gap-2 sm:cursor-pointer hover:text-base-content/70 transition-colors"
                onClick={() => setIsDetailsModalOpen(true)}
              >
                <span className="text-sm sm:text-xl">{t("bonus:details")}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </>)}
            {(!isAuthenticated || disabled) && (<p
              className="text-2xl sm:text-5xl text-base-content font-black leading-6 sm:leading-11 whitespace-pre-line uppercase">
                <span className="text-base-content block">
                  {t("bonus:enjoy")}
                </span>
              <span className="text-primary block">
                  {t("casino:exclusive")}
                </span>
              <span className="text-primary">
                  {t("bonus:rewards")}
                </span>
            </p>)}
            {/* CollectorCard - 只在PC端显示 */}
            {/* {!isMobile && (
              <div className="absolute bottom-6 left-6">
                <BonusCollectorCard className="relative z-10" />
              </div>
            )} */}
          </div>
          <img
            src={bonusHeroImage}
            alt=""
            className="object-cover w-[512px] object-top hidden sm:block absolute right-0 rtl:right-auto rtl:left-0 top-0"
          />
        </div>
        <img
          src={bonusHeroImage}
          alt=""
          className="absolute -right-8 rtl:right-auto rtl:-left-2 object-cover w-[233px] object-top h-[158px] sm:hidden rtl:rotate-y-180"
        />
      </div>

      <BonusDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
      />
    </div>
  );
}
