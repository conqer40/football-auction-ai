using System;
using System.Diagnostics;
using System.IO;
using System.Threading;
using System.Windows.Forms;

namespace FootballAuctionAI
{
    static class Program
    {
        static void Log(string msg)
        {
            try
            {
                string appDir = AppDomain.CurrentDomain.BaseDirectory;
                string logFile = Path.Combine(appDir, "app_debug.log");
                File.AppendAllText(logFile, DateTime.Now.ToString("HH:mm:ss") + " " + msg + "\r\n");
            }
            catch {}
        }

        [STAThread]
        static void Main()
        {
            try
            {
                string appDir = AppDomain.CurrentDomain.BaseDirectory;
                Log("Starting FootballAuctionAI...");

                string nodePath = "node";
                string defaultNode = @"C:\Program Files\nodejs\node.exe";

                if (File.Exists(defaultNode))
                {
                    nodePath = defaultNode;
                    Log("Using node at: " + defaultNode);
                }
                else
                {
                    Log("Default node.exe not found at C:\\Program Files\\nodejs\\node.exe, using PATH node");
                }

                string serverJs = Path.Combine(appDir, "server.js");
                if (!File.Exists(serverJs))
                {
                    Log("Error: server.js not found at " + serverJs);
                    MessageBox.Show("لم يتم العثور على ملف server.js في المجلد!", "خطأ في التشغيل", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }

                string envFile = Path.Combine(appDir, ".env");
                string envExample = Path.Combine(appDir, ".env.example");
                if (!File.Exists(envFile) && File.Exists(envExample))
                {
                    File.Copy(envExample, envFile);
                    Log("Copied .env.example to .env");
                }

                ProcessStartInfo nodePsi = new ProcessStartInfo();
                nodePsi.FileName = nodePath;
                nodePsi.Arguments = "\"" + serverJs + "\"";
                nodePsi.WorkingDirectory = appDir;
                nodePsi.UseShellExecute = true;
                nodePsi.WindowStyle = ProcessWindowStyle.Hidden;

                Process nodeProc = new Process();
                nodeProc.StartInfo = nodePsi;
                
                try
                {
                    nodeProc.Start();
                    Log("Node server process launched successfully.");
                }
                catch (Exception ex)
                {
                    Log("Node launch exception: " + ex.Message);
                    MessageBox.Show("لم يتم العثور على برنامج Node.js على جهازك!\nيرجى تثبيت Node.js من nodejs.org\n\nالتفاصيل: " + ex.Message, "Node.js غير متاح", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }

                Thread.Sleep(2000);

                try
                {
                    ProcessStartInfo browserPsi = new ProcessStartInfo();
                    browserPsi.FileName = "http://localhost:3000";
                    browserPsi.UseShellExecute = true;
                    Process.Start(browserPsi);
                    Log("Browser opened to http://localhost:3000");
                }
                catch (Exception ex)
                {
                    Log("Browser open exception: " + ex.Message);
                    MessageBox.Show("تم تشغيل السيرفر بنجاح! يرجى فتح الرابط يدويًا في المتصفح:\nhttp://localhost:3000\n\n" + ex.Message, "فتح المتصفح", MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
            }
            catch (Exception ex)
            {
                Log("Fatal Exception: " + ex.ToString());
                MessageBox.Show("حدث خطأ غير متوقع:\n" + ex.Message, "خطأ", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }
}
