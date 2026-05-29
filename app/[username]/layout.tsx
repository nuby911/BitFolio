import { Metadata } from 'next';
import dbConnect from '@/lib/mongodb';
import UserSchema from '@/models/User';
import PortfolioSchema from '@/models/Portfolio';

type Props = {
  params: Promise<{ username: string }>;
  children: React.ReactNode;
};

export async function generateMetadata(
  props: { params: Promise<{ username: string }> }
): Promise<Metadata> {
  try {
    const resolvedParams = await props.params;
    const username = resolvedParams?.username;

    if (!username) {
      return {
        title: 'BitFolio | Profile',
        description: 'Construct your pixel perfect portfolio in the digital void.',
      };
    }

    await dbConnect();
    const user = await UserSchema.findOne({ username: username.toLowerCase() });
    if (!user) {
      return {
        title: 'Not Found | BitFolio',
        description: 'Portfolio not found in the digital void.',
      };
    }

    const portfolio = await PortfolioSchema.findOne({ user_id: user._id });
    if (!portfolio) {
      return {
        title: `${user.username} | BitFolio`,
        description: 'Portfolio not constructed yet.',
      };
    }

    const title = `${portfolio.full_name} (@${user.username}) | BitFolio`;
    const description = portfolio.bio || 'Check out my awesome retro-cyberpunk online portfolio built with BitFolio!';
    const imageUrl = portfolio.avatar_url || 'https://ais-pre-h4e7qj4izl7tak5jiho3sd-796560710417.asia-east1.run.app/bitfolio_og_preview.png';

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: 'profile',
        username: user.username,
        images: [
          {
            url: imageUrl,
            width: 800,
            height: 800,
            alt: portfolio.full_name,
          },
        ],
      },
      twitter: {
        card: 'summary',
        title,
        description,
        images: [imageUrl],
      },
    };
  } catch (error) {
    return {
      title: 'Profile | BitFolio',
      description: 'Check out this awesome retro-cyberpunk online portfolio!',
    };
  }
}

export default function UsernameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
