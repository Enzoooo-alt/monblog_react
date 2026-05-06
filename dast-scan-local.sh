#!/bin/bash

APP_URL="https://monblog-react.vercel.app/"
REPORT_DIR="$(pwd)/zap-report"
REPORT_FILE="report.html"

mkdir -p "$REPORT_DIR"

echo "🚀 Scan DAST sur $APP_URL"

zaproxy \
  -cmd \
  -quickurl "$APP_URL" \
  -quickout "$REPORT_DIR/$REPORT_FILE"

echo "✅ Scan terminé"
echo "📄 Rapport : $REPORT_DIR/$REPORT_FILE"