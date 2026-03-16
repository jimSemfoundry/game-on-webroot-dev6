import { Modal } from "@/components/ui/Modal.tsx";
import { useTranslation } from "react-i18next";
import { useNavigate } from "@tanstack/react-router";
import { EBonus } from "@/components/modal/bonus-wallet/components.tsx";
import { useSettlementCurrency } from "@/contexts/SettlementCurrencyContext.tsx";
import { useEarliestPendingRecord } from "@/query/free-spins.tsx";
import { useEffect, useRef } from "react";
import { ConfirmBox } from "@/components/modal/UserFinanceModal/c/ConfirmBox.tsx";
import { emitter } from "@/store/emitter.ts";

export const GetPromoCodeModal = (
  {
    data,
    open,
    onClose
  }: {
    data: Record<string, any>;
    open: boolean;
    onClose: () => void;
  }) => {
  const navigate = useNavigate();

  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { t } = useTranslation();

  // 设置结算币种
  const { updateSettlementCurrency } = useSettlementCurrency();

  // TODO: 获取用户现有的免费旋转数据
  //       DATA_ACQUISITION 标记是为了不影响现有数据交互流程
  const { data: freeSpins, refetch: refetchFreeSpins } = useEarliestPendingRecord("DATA_ACQUISITION");

  const clearIntervalFun = () => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  };

  // TODO: 确保FreeSpins有数据了再完成跳转,用户可以第一时间在首页看到FreeSpins
  useEffect(() => {
    const shouldPoll = open && data?.code === 0 && data?.type?.includes("free_spin");

    if (!shouldPoll || freeSpins?.id) {
      clearIntervalFun();
      return;
    }

    if (!pollingRef.current) {
      pollingRef.current = setInterval(() => {
        void refetchFreeSpins();
      }, 3_000);
    }

    return clearIntervalFun;
  }, [open, data?.code, data?.type, freeSpins?.id, refetchFreeSpins]);

  return (
    <Modal
      isOpen={open}
      title=""
      onClose={onClose}
      className="bg-base-400 md:max-w-[360px] hide-scrollbar"
      position="modal-middle"
    >
      <div className="flex flex-col gap-4 items-center font-semibold overflow-hidden">
        <div className="flex flex-col gap-4 items-center">
          <p className="text-lg font-extrabold">
            {data?.code === 0
              ? <span className={"text-primary"}>{t("bonus:congratulations")}</span>
              : <span className={"text-warning"}>{t("transaction:transactionStatus.failed")}</span>}
          </p>
          <p className="text-base-content/50 text-sm text-center">
            {data?.code === 0 && t("bonus:claim_successful")}
            {data?.code === 51016 && t("bonus:promo_expired")}
            {data?.code === 51017 && t("bonus:promo_claimed")}
            {data?.code === 51007 && t("bonus:invalid_parameter")}
            {data?.code === 51008 && t("bonus:promo_invalid")}
            {data?.code === 51018 && t("bonus:promo_claim_limit")}
            {data?.code === 51014 && t("bonus:promo_unavailable")}
            {data?.code === 51019 && t("bonus:promo_claim_limit")}
            {data?.code === 51020 && t("bonus:similar_event")}
            {data?.code === 51021 && t("bonus:not_started_yet")}
            {data?.code === 51022 && t("bonus:not_eligible")}
            {data?.code === 51023 && t("bonus:cannot_claim")}
          </p>
        </div>

        {/* TODO: FreeSpins较特殊,需要和其他手动优惠码区分 */}
        {!data?.type?.includes("free_spin") &&
          (<button
            className={"btn btn-primary min-w-30"}
            onClick={() => {
              onClose();

              // BonusWallet优惠码获取成功,去彩金详情页操作彩金
              if (data?.type?.includes("bonus_wallet")) {
                void navigate({ to: "/dollars/bonus" });
                void updateSettlementCurrency(EBonus.TOKEN);
              }

              // 常规优惠码获取,无操作
              if (data?.type?.includes("manual_bonus")) {
              }
            }}>
            {t("bonus:gotIt")}
          </button>)}

        {/* TODO: 确保FreeSpins有数据了再完成跳转,用户可以第一时间在首页看到FreeSpins */}
        {data?.type?.includes("free_spin") &&
          (<ConfirmBox
            loading={!freeSpins && data?.code === 0 && data?.type?.includes("free_spin")}
            onClick={() => {
              if (!freeSpins) return;

              onClose();

              // TODO: 通知首页的FreeSpins接口更新数据,呈现UX
              emitter.emit("OPEN_FREE_SPINS");

              // TODO: FreeSpins优惠码获取成功,去首页领取FreeSpins
              void navigate({
                to: "/casino", search: {
                  redirect: undefined,
                  startapp: undefined,
                  openLogin: undefined,
                  openSignUp: undefined,
                  openFinance: undefined
                }
              });
            }}
            className={"w-auto"}
          >{!freeSpins ? t("bonus:item.ongoing") : t("bonus:completed")}</ConfirmBox>)}
      </div>
    </Modal>
  );
};

export default GetPromoCodeModal;
