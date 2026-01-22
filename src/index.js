import { ImageResponse } from "@cloudflare/pages-plugin-vercel-og/api";
import { loadGoogleFont } from "./utils.js";

export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);
		const username = url.searchParams.get('u') || 'daudau';
		const name = url.searchParams.get('n') || 'Nguyen Viet';
		const avatar = url.searchParams.get('a') || '';

		const totalGames = url.searchParams.get('tg') || '36';
		const playedTime = url.searchParams.get('pt') || '41h 5m';

		const displayText = `@${username}${name}${totalGames}GAMES${playedTime}PLAYEDrebit.cc`;
		const statsText = `${totalGames}${playedTime}`;

		const [fontRegular, fontBold, fontStats] = await Promise.all([
			loadGoogleFont("Inter", displayText),
			loadGoogleFont("Inter:wght@700", displayText),
			loadGoogleFont("Space+Grotesk:wght@700", statsText),
		]);

		return new ImageResponse(
			<div style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				fontFamily: 'Inter',
				backgroundColor: '#fff',
				padding: '60px 80px',
				position: 'relative',
			}}>
				{/* Watermark */}
				<div style={{
					position: 'absolute',
					bottom: '30px',
					right: '40px',
					display: 'flex',
					alignItems: 'center',
					gap: '8px',
				}}>
					<img
						src="https://rebit.cc/icons/icon-48x48.png"
						width={24}
						height={24}
						style={{ borderRadius: '4px' }}
					/>
					<span style={{
						fontSize: '20px',
						color: '#ccc',
					}}>
						rebit.cc
					</span>
				</div>
				{/* Top section with avatar and info */}
				<div style={{
					display: 'flex',
					alignItems: 'flex-start',
					marginBottom: '60px',
				}}>
					{/* Avatar */}
					{avatar ? (
						<img
							src={avatar}
							width={160}
							height={160}
							style={{
								borderRadius: '16px',
								objectFit: 'cover',
							}}
						/>
					) : (
						<div style={{
							width: '160px',
							height: '160px',
							borderRadius: '16px',
							backgroundColor: '#e5e5e5',
							display: 'flex',
						}} />
					)}

					{/* User info */}
					<div style={{
						display: 'flex',
						flexDirection: 'column',
						marginLeft: '40px',
					}}>
						<span style={{
							fontSize: '28px',
							color: '#666',
							marginBottom: '4px',
						}}>
							@{username}
						</span>
						<span style={{
							fontSize: '48px',
							fontWeight: 700,
							color: '#1a1a1a',
							marginBottom: '4px',
						}}>
							{name}
						</span>

					</div>
				</div>

				{/* Stats section */}
				<div style={{
					display: 'flex',
					gap: '80px',
				}}>
					{/* Games stat */}
					<div style={{
						display: 'flex',
						flexDirection: 'column',
					}}>
						<span style={{
							fontSize: '48px',
							fontWeight: 700,
							color: '#1a1a1a',
							fontFamily: 'Space Grotesk',
						}}>
							{totalGames}
						</span>
						<span style={{
							fontSize: '20px',
							color: '#999',
							letterSpacing: '1px',
						}}>
							GAMES
						</span>
					</div>

					{/* Played time stat */}
					<div style={{
						display: 'flex',
						flexDirection: 'column',
					}}>
						<span style={{
							fontSize: '48px',
							fontWeight: 700,
							color: '#1a1a1a',
							fontFamily: 'Space Grotesk',
						}}>
							{playedTime}
						</span>
						<span style={{
							fontSize: '20px',
							color: '#999',
							letterSpacing: '1px',
						}}>
							PLAYED
						</span>
					</div>
				</div>
			</div>,
			{
				width: 1200,
				height: 630,
				fonts: [
					{
						name: 'Inter',
						data: fontRegular,
						style: 'normal',
						weight: 400,
					},
					{
						name: 'Inter',
						data: fontBold,
						style: 'normal',
						weight: 700,
					},
					{
						name: 'Space Grotesk',
						data: fontStats,
						style: 'normal',
						weight: 700,
					}
				]
			}
		);
	}
}
