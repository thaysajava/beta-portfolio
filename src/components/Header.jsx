import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'

export default function Header() {
  return (
    <header className="header">

    

      <ShaderGradientCanvas
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}




      >
        <ShaderGradient
          animate="on"
          axesHelper="off"
          brightness={1.2}
          cAzimuthAngle={180}
          cDistance={2.9}
          cPolarAngle={120}
          cameraZoom={1}
          color1="#ebedff"
          color2="#f3f2f8"
          color3="#dbf8ff"
          destination="onCanvas"
          embedMode="off"
          envPreset="city"
          format="gif"
          fov={45}
          frameRate={10}
          gizmoHelper="hide"
          grain="off"
          lightType="3d"
          pixelDensity={1}
          positionX={0}
          positionY={0.5}
          positionZ={0}
          range="disabled"
          rangeEnd={40}
          rangeStart={0}
          reflection={0.1}
          rotationX={0}
          rotationY={0}
          rotationZ={-90}
          shader="defaults"
          type="waterPlane"
          uAmplitude={4}
          uDensity={1.5}
          uFrequency={5.5}
          uSpeed={0.4}
          uStrength={2}
          uTime={0.2}
          wireframe={false}
        />
      </ShaderGradientCanvas>

      
      <div className="perfil">
        <div className="foto">
          <img src="/img/Capturar.jpg" alt="eu bonita" />
        </div>
        <h1>
          <i className="fa-solid fa-code" style={{ color: '#bbdeff' }}></i>
          {' '}Roberta Marques{' '}
          <i className="fa-solid fa-code" style={{ color: '#bbdeff' }}></i>
        </h1>
        <p>Desenvolvedora Back-end</p>
        <p><strong>Contatos</strong></p>
        <div className="social">
          <a href="https://www.linkedin.com/in/thaymarques/" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="https://github.com/thaysajava" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://drive.google.com/file/d/148GHdjLWe_kBgGC61zEwRQUFrgyJ4OT-/view?usp=drive_link" target="_blank" rel="noreferrer">
            <i className="fa-solid fa-file"></i>
          </a>
        </div>
      </div>

    </header>
  )
}
