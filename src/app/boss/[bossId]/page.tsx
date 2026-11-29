import { bosses } from '@/data/bosses';
import { notFound } from 'next/navigation';
import BattleWithStory from '@/components/story/BattleWithStory';

interface BossPageProps {
    params: Promise<{ bossId: string }>;
}

export async function generateStaticParams() {
    return bosses.map((boss) => ({
        bossId: boss.id,
    }));
}

export default async function BossPage({ params }: BossPageProps) {
    const { bossId } = await params;
    const boss = bosses.find(b => b.id === bossId);

    if (!boss) {
        notFound();
    }

    // Use the boss's relevant chapter for question pool
    // Special case: boss_awamil (final boss) uses chapter 15 with dedicated pool
    const battleChapterId = boss.id === 'boss_awamil'
        ? 15
        : (boss.relevantChapters[0] ?? boss.requiredChapterId);

    return (
        <BattleWithStory
            chapterId={battleChapterId}
            enemyName={boss.name}
            bossId={boss.id}
        />
    );
}
