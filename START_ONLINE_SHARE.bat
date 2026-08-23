@echo off
chcp 65001 > nul
title مزاد الأساطير AI - مشاركة الرابط أونلاين مجاناً

echo 1. جاري التأكد من تشغيل السيرفر...
start "" "%~dp0FootballAuctionAI.exe"

timeout /t 3 /nobreak > nul

node "%~dp0scripts\share.js"

pause
