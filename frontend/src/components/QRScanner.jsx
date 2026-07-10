import {
  Html5QrcodeScanner,
  Html5QrcodeScanType,
} from "html5-qrcode";

import { useEffect } from "react";

const QRScanner = ({
  onScanSuccess,
}) => {

  useEffect(() => {

    const scanner =
      new Html5QrcodeScanner(
        "reader",
        {
          fps: 10,

          qrbox: 250,

          supportedScanTypes: [
            Html5QrcodeScanType.SCAN_TYPE_CAMERA,
          ],
        },
        false
      );

    scanner.render(

      async (
        decodedText
      ) => {

        try {

          console.log(
            "RAW QR:",
            decodedText
          );

          let parsedData;

          // =====================
          // TRY JSON FORMAT
          // =====================

          try {

            parsedData =
              JSON.parse(
                decodedText
              );

          }

          // =====================
          // FALLBACK PLAIN TEXT
          // =====================

          catch {

            parsedData = {
              assetName:
                decodedText,

              assetTag:
                `QR-${Date.now()}`,
            };
          }

          // =====================
          // SAFETY DEFAULTS
          // =====================

          parsedData = {

            assetName:
              parsedData.assetName ||
              "Unknown Asset",

            assetTag:
              parsedData.assetTag ||
              `QR-${Date.now()}`,

            category:
              parsedData.category ||
              "Other",

            brand:
              parsedData.brand ||
              "",

            department:
              parsedData.department ||
              "",
          };

          onScanSuccess(
            parsedData
          );

          await scanner.clear();

        } catch (err) {

          console.log(
            "QR ERROR:",
            err
          );

          alert(
            "Invalid QR Code"
          );

        }

      },

      () => {}
    );

    return () => {

      scanner
        .clear()
        .catch(() => {});
    };

  }, []);

  return (

    <div className="mt-4">

      <div id="reader"></div>

    </div>

  );

};

export default QRScanner;