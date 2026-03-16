import { useCallback } from "react";
import { useCurrentUser } from "@/hooks/api/useAuth.ts";
import { useCountryCodeByIp } from "@/sections/profile/security/helper.ts";
import { useBanGameList } from "@/query/game.ts";
import { fn_ban_regions, fn_regions } from "@/utils/helper.ts";

/**
 * 检查游戏是否被禁止的 hook
 * @param enabledBanGameList 是否启用禁止游戏列表
 * @returns 检查游戏是否被禁止的函数
 */
export function useBannedGameCheck(enabledBanGameList = true) {
  // 获取用户和地区信息
  const { data: user } = useCurrentUser();
  const { data: country } = useCountryCodeByIp();
  const { data: banGameList } = useBanGameList(enabledBanGameList);

  const is_show_blocked_games = user?.user.is_show_blocked_games === 1;

  // 检查游戏是否被禁止的函数
  return useCallback((game: any) => {
    if (!is_show_blocked_games) return false;

    // 地区禁止 - method 1: 使用 banGameList
    if (banGameList?.data) {
      const ban_ip_games = banGameList?.data?.ban_ip_games ?? [];
      if (ban_ip_games.find((inner_game_id: string) => inner_game_id === game?.inner_game_id)) {
        return true;
      }
    }

    // 地区禁止 - method 2: 使用游戏数据中的 ban_regions
    const country_code = country?.data?.country_code ?? "";
    const limit1 = fn_ban_regions(game?.ban_regions ?? "", country_code);
    const limit2 = fn_regions(game?.regions ?? "", country_code);

    return limit1 || limit2;
  }, [is_show_blocked_games, banGameList, country?.data?.country_code]);
}
