import React from 'react';
import style from '../style';

const STYLE = { width: "100%", height: "80vh", border: "none", display: "flex", ...style.container };

export default function DemoEmbed({ url }: { url: string }): React.JSX.Element {
    const [running, setRunning] = React.useState(false);
    return running ? <iframe src={url} style={STYLE} /> : <div style={STYLE}><button style={{ margin: "auto", ...style.button }} onClick={() => setRunning(true)}>Play</button></div>
}