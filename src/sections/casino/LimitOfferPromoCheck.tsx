import { PropsWithChildren, useEffect } from "react";
import { useBoundStore } from "@/store";
import { authService } from "@/services/authService.ts";
import { useAuth } from "@/contexts/AuthContext.tsx";
import { useCheckDetailPromo } from "@/hooks/api/useAuth.ts";

/**
 * ⚠️ 存在多次弹出的时机, 非一次性
 * @param props
 * @constructor
 */
export const LimitOfferPromoCheck = (props: PropsWithChildren) => {
  const { user } = useAuth();

  const setSyncAction = useBoundStore((state) => state.setSyncAction);

  // 检查LimitOffer资格
  const { data: promo, refetch: refetchPromoCheck } = useCheckDetailPromo();

  useEffect(() => {
    if (!user?.id) return;

    try {
      // 激活优惠活动
      // 条件: 用户余额小于等于0的时候
      if (promo?.code === 51005) {
        authService.getCurrentPromo().then((res) => {
          if (res.data) {
            setSyncAction("OPEN_LIMIT_OFFER_MODAL", res.data);

            void refetchPromoCheck()
          }
        });
      }
    } catch {
    }
  }, [promo?.code, user?.id]);

  return props.children;
};