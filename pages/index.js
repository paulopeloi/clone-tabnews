'use client';

import { useState, useEffect } from 'react';

export default function HomePage() {
	const [noClicked, setNoClicked] = useState(false);
	const [yesButtonPos, setYesButtonPos] = useState({ top: '55%', left: '50%' });
	const [noButtonPos, setNoButtonPos] = useState({ top: '65%', left: '50%' });

	useEffect(() => {
		const isMobile = window.innerWidth <= 768;
		if (isMobile) {
			setYesButtonPos({ top: '55%', left: '50%' });
			setNoButtonPos({ top: '65%', left: '50%' });
		} else {
			setYesButtonPos({ top: '60%', left: '40%' });
			setNoButtonPos({ top: '60%', left: '60%' });
		}
	}, []);

	const moveButton = () => {
		const randomTop = Math.floor(Math.random() * 70 + 15) + '%';
		const randomLeft = Math.floor(Math.random() * 70 + 15) + '%';
		setYesButtonPos({ top: randomTop, left: randomLeft });
	};

	if (noClicked) {
		return (
			<div style={containerStyle}>
				<h1 style={titleStyle}>Não adianta recusar, nós vamos assistir sim! 😂</h1>
				<div style={videoWrapper}>
					<iframe
						style={iframeStyle}
						src="https://www.youtube.com/embed/eQLxAGEV_6U?autoplay=1"
						title="YouTube video player"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
					></iframe>
				</div>
				<p style={{ marginTop: '20px', fontSize: '1.6rem' }}>That's what she said! 👔</p>
			</div>
		);
	}

	return (
		<div style={containerStyle}>
			<h1 style={titleStyle}>Bora assistir The Office novamente mas em inglês? ☕</h1>
			
			<div style={buttonContainer}>
				<button
					onMouseEnter={moveButton}
					onTouchStart={moveButton}
					onClick={moveButton}
					style={{
						...buttonStyle,
						backgroundColor: '#4CAF50',
						position: 'fixed',
						top: yesButtonPos.top,
						left: yesButtonPos.left,
						transform: 'translate(-50%, -50%)',
						transition: 'all 0.2s ease',
						zIndex: 10
					}}
				>
					SIM
				</button>

				<button
					onClick={() => setNoClicked(true)}
					style={{ 
						...buttonStyle, 
						backgroundColor: '#f44336',
						position: 'fixed',
						top: noButtonPos.top,
						left: noButtonPos.left,
						transform: 'translate(-50%, -50%)'
					}}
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
	minHeight: '100vh',
	backgroundColor: '#1a1a1a',
	color: '#ffffff',
	fontFamily: 'sans-serif',
	textAlign: 'center',
	padding: '20px',
	overflow: 'hidden'
};

const titleStyle = { 
	fontSize: 'clamp(1.5rem, 8vw, 2.5rem)',
	marginBottom: '40px',
	maxWidth: '600px'
};

const buttonContainer = {
	width: '100%',
	height: '50vh',
	position: 'relative'
};

const buttonStyle = {
	padding: '12px 25px',
	minWidth: '100px',
	fontSize: 'clamp(1rem, 5vw, 1.5rem)',
	fontWeight: 'bold',
	border: 'none',
	borderRadius: '10px',
	cursor: 'pointer',
	color: 'white',
	boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
};

const videoWrapper = {
	width: '100%',
	maxWidth: '560px',
	aspectRatio: '16/9',
	boxShadow: '0px 0px 20px rgba(255, 255, 255, 0.2)',
	borderRadius: '10px',
	overflow: 'hidden'
};

const iframeStyle = {
	width: '100%',
	height: '100%',
	border: 'none'
};