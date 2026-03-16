import { useTranslation } from "react-i18next";
import { ConfirmBox } from "@/components/modal/UserFinanceModal/c/ConfirmBox.tsx";
import { useCallback, useState } from "react";
import { authService } from "@/services/authService.ts";
import { ErrorMessageBox } from "@/components/modal/UserFinanceModal/c/ErrorMessageBox.tsx";
import { InnerErrorWrapper } from "@/components/modal/UserFinanceModal/c/InnerComponents.tsx";
import { useBoundStore } from "@/store";
import { uuidv4Generate } from "@/utils/helper.ts";

export const GetPromoCodeCard = () => {
  const { t } = useTranslation();

  const openModal = useBoundStore((state) => state.openModal);

  const [state, setState] = useState({
    isPending: false,
    promoCode: ""
  });

  const isError = state.promoCode !== "" && !/^[A-Za-z0-9]{3,}$/.test(state.promoCode);

  const handle = useCallback(async () => {
    setState(prev => ({ ...prev, isPending: true }));

    try {
      const device_id = uuidv4Generate();

      // device_id: 服务于风控
      const response = await authService.userClaimPromoCode(state.promoCode, device_id);

      // 优惠码获取结果
      openModal("OPEN_GET_PROMO_CODE_MODAL", { ...response });

      if (response?.code === 0) setState(prev => ({ ...prev, promoCode: "" }));
    } catch (_error) {
      console.info(_error);
    } finally {
      setState(prev => ({ ...prev, isPending: false }));
    }
  }, [state.promoCode]);

  return (
    <div
      className={`relative 
      flex w-full flex-col 
      gap-3 overflow-hidden rounded-field
      bg-base-200 p-4 shadow-md transition-transform 
      duration-200 hover:-translate-y-1 sm:p-5 mt-1 sm:my-4`}
    >
      <p className={"text-sm font-bold sm:text-base text-left w-full"}>
        {t("finance:limitedOffers")}
      </p>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <p
          className="hidden sm:block text-xs text-base-content/60 leading-5 sm:flex-1 text-left w-full whitespace-pre-line">
          {t("bonus:redeem_promotional")}
        </p>
        <InnerErrorWrapper>
          <div className="flex gap-2">
            <input
              type="text"
              value={state.promoCode}
              onChange={(e) => {
                setState(prev => ({ ...prev, promoCode: e.target.value?.trim() }));
              }}
              className={"input bg-base-300 w-full border-0 !outline-0 font-semibold px-4"}
              placeholder={t("finance:enter")} />
            <ConfirmBox
              loading={state.isPending}
              disabled={!state.promoCode || isError}
              className={"flex-1"}
              onClick={handle}>{t("bonus:claim")}</ConfirmBox>
          </div>
          <ErrorMessageBox
            sample
            show={isError}
            content={t("bonus:promo_format_error", { length: 3 })} />
        </InnerErrorWrapper>
        <p
          className="block sm:hidden text-xs text-base-content/60 leading-5 sm:flex-1 text-left w-full whitespace-pre-line">
          {t("bonus:redeem_promotional")}
        </p>
      </div>
    </div>
  );
};
