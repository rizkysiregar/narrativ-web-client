import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router";

import { useSession } from "~/api/session";
import { MessageButton } from "~/features/chat";
import { SafetyMenu } from "~/features/safety";
import { formatCount } from "~/shared/lib/format";
import { nonBlank } from "~/shared/lib/text";
import { Avatar } from "~/shared/ui/avatar";

import { Button, buttonVariants } from "~/shared/ui/button";
import { ShareButton } from "~/shared/ui/share-button";

import { useFollow, useFollowStatus, type PublicUser } from "../api";

export function ProfileHeader({ user }: { user: PublicUser }) {
  const { t, i18n } = useTranslation();
  const status = useFollowStatus(user.id);
  const self = useSession((state) => state.user?.userId === user.id);
  const navigate = useNavigate();
  const username = user.username ?? "";
  const count = (value: number | undefined) =>
    value === undefined ? "–" : formatCount(value, i18n.language);

  return (
    <header className="flex flex-col items-center gap-4 border-b border-line px-4 py-8 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
      <Avatar src={user.profileImageUrl} name={username} size="lg" />
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="heading truncate text-3xl">{nonBlank(user.fullName) ?? `@${username}`}</h1>
        <p className="text-muted">@{username}</p>
        {nonBlank(user.bio) && (
          // line breaks of the bio are kept; a long word must not push the layout wider
          <p className="mt-1 max-w-prose break-words whitespace-pre-line">{nonBlank(user.bio)}</p>
        )}
        <nav
          aria-label={t("profile.connections")}
          className="mt-2 flex justify-center gap-5 text-sm sm:justify-start"
        >
          <Link to={`/u/${username}/followers`} className="hover:underline">
            <strong className="font-semibold">{count(status.data?.followerCount)}</strong>{" "}
            <span className="text-muted">
              {t("profile.followers", { count: status.data?.followerCount ?? 0 })}
            </span>
          </Link>
          <Link to={`/u/${username}/following`} className="hover:underline">
            <strong className="font-semibold">{count(status.data?.followingCount)}</strong>{" "}
            <span className="text-muted">{t("profile.following")}</span>
          </Link>
        </nav>
      </div>
      <div className="flex items-center gap-2 sm:ml-auto">
        <ShareButton
          path={`/u/${username}`}
          title={t("profile.shareTitle", { username })}
          label={t("profile.share")}
        />
        {self && (
          <Link to="/settings/profile" className={buttonVariants({ variant: "secondary" })}>
            {t("profile.edit")}
          </Link>
        )}
        {!self && user.id && <MessageButton userId={user.id} />}
        {!self && user.id && status.data && (
          <FollowButton userId={user.id} following={status.data.isFollowing ?? false} username={username} />
        )}
        {!self && user.id && (
          <SafetyMenu
            target={{ type: "USER", id: user.id }}
            user={{ id: user.id, username }}
            onBlocked={() => void navigate("/", { replace: true })}
          />
        )}
      </div>
    </header>
  );
}

function FollowButton({
  userId,
  following,
  username,
}: {
  userId: string;
  following: boolean;
  username: string;
}) {
  const { t } = useTranslation();
  const follow = useFollow(userId);

  return (
    <Button
      variant={following ? "secondary" : "primary"}
      aria-pressed={following}
      aria-label={following ? t("profile.unfollowUser", { username }) : t("profile.followUser", { username })}
      onClick={() => {
        follow.mutate(!following);
      }}
    >
      {following ? t("profile.followingButton") : t("profile.follow")}
    </Button>
  );
}
