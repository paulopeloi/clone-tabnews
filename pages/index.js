'use client';

import { useState } from 'react';

export default function HomePage() {
	const [noClicked, setNoClicked] = useState(false);
	const [yesButtonPos, setYesButtonPos] = useState({ top: '50%', left: '40%' });

	const moveButton = () => {
		const randomTop = Math.floor(Math.random() * 80 + 10) + '%';
		const randomLeft = Math.floor(Math.random() * 80 + 10) + '%';
		setYesButtonPos({ top: randomTop, left: randomLeft });
	};

	if (noClicked) {
		return (
			<div style={containerStyle}>
				<h1 style={titleStyle}>Não adianta recusar, nós vamos assistir sim! 😂</h1>
				<div style={videoWrapper}>
					<iframe
						width="560"
						height="315"
						src="https://www.youtube.com/embed/eQLxAGEV_6U?autoplay=1"
						title="YouTube video player"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
					></iframe>
				</div>
				<p style={{ marginTop: '20px', fontSize: '1.2rem' }}>That's what she said! 👔</p>
			</div>
		);
	}

	return (
		<div style={containerStyle}>
			<h1 style={titleStyle}>Bora assistir The Office novamente mas em inglês? ☕</h1>
			<div style={{ display: 'flex', gap: '20px', marginTop: '30px', width: '100%', height: '300px', position: 'relative' }}>

				{/* Botão SIM que foge */}
				<button
					onMouseEnter={moveButton}
					onClick={moveButton}
					style={{
						...buttonStyle,
						backgroundColor: '#4CAF50',
						position: 'absolute',
						top: yesButtonPos.top,
						left: yesButtonPos.left,
						transition: 'all 0.2s ease'
					}}
				>
					SIM
				</button>

				<button
					onClick={() => setNoClicked(true)}
					style={{ ...buttonStyle, backgroundColor: '#f44336', position: 'absolute', top: '50%', left: '55%' }}
				>
					NÃO
				</button>
			</div>
		</div>
	);
}

const containerStyle = {
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'center',
	justifyContent: 'center',
	height: '100vh',
	backgroundColor: '#1a1a1a',
	color: '#ffffff',
	fontFamily: 'sans-serif',
	textAlign: 'center',
	padding: '20px'
};

const titleStyle = { fontSize: '2.5rem', marginBottom: '20px' };

const buttonStyle = {
	padding: '15px 30px',
	fontSize: '1.5rem',
	fontWeight: 'bold',
	border: 'none',
	borderRadius: '10px',
	cursor: 'pointer',
	color: 'white'
};

const videoWrapper = {
	marginTop: '20px',
	boxShadow: '0px 0px 20px rgba(255, 255, 255, 0.2)',
	borderRadius: '10px',
	overflow: 'hidden'
};