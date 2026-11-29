import BattleWithStory from '@/components/story/BattleWithStory';
import { chapters } from '@/data/chapters';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    return chapters.map((chapter) => ({
        chapterId: chapter.id.toString(),
    }));
}

interface BattlePageProps {
    params: Promise<{ chapterId: string }>;
}

export default async function BattlePage({ params }: BattlePageProps) {
    const { chapterId } = await params;
    const chapter = chapters.find(c => c.id === parseInt(chapterId));

    if (!chapter) {
        notFound();
    }

    return (
        <BattleWithStory
            chapterId={chapter.id}
            enemyName={chapter.enemies[0] || 'Grammar Error'}
        />
    );
}
