@echo off
cd /d "%~dp0\..\.."
"%CD%\python\python.exe" -c "import sys; sys.path[:0] = ['.', r'python\Lib\site-packages']; from plugins._game_editor.run import main; main()" %*
pause
