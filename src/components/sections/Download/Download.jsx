import { QRCodeSVG } from "qrcode.react";
import styles from "./Download.module.css";
import Container from "../../common/Container/Container";
import Button from "../../common/Button/Button";
import Icon from "../../common/Icon/Icon";
import { SITE } from "../../../data/site";

export default function Download() {
  return (
    <section
      id="descargar-apk"
      className={styles.section}
      aria-labelledby="download-title"
    >
      <Container>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <p className={styles.badge}>
              <Icon name="android" /> Android APK Oficial Versión{" "}
              {SITE.apkVersion} (Compilación Estable)
            </p>
            <h2 id="download-title" className={styles.title}>
              Descarga WinBin Estudiantil para Celulares y Tablets
            </h2>
            <p className={styles.lead}>
              Lleva tu progreso ecológico a todas partes. Consulta en tiempo
              real tus puntos acumulados en el Kiosco del colegio, personaliza a
              Binny con nuevos accesorios y desafía a otros salones en misiones
              de fin de semana.
            </p>

            <div className={styles.actions}>
              <Button
                href={SITE.apkUrl}
                download="WinBin.apk"
                variant="light"
                size="lg"
                icon="download"
              >
                Descargar WinBin APK
              </Button>
              <p className={styles.requirements}>
                <span>
                  <Icon name="android" /> Android 8.0 o superior
                </span>
                <span>
                  <Icon name="block" /> 100% Libre de Anuncios
                </span>
              </p>
            </div>
          </div>

          <div className={styles.qrBox}>
            <div className={styles.qrFrame}>
              <QRCodeSVG
                value={SITE.webAppUrl}
                size={200}
                level="M"
                marginSize={0}
                fgColor="#0b2e1f"
                bgColor="#ffffff"
                title="Código QR para abrir WinBin en el navegador"
              />
            </div>
            <p className={styles.qrCaption}>Escanea con tu celular</p>
            <Button
              href={SITE.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="light"
              size="lg"
              icon="open_in_new"
            >
              Abrir WinBin Web
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}