import http.server
import socketserver
import webbrowser
import os
import time

# 设置服务器端口
PORT = 8000

# 获取当前目录
current_dir = os.path.dirname(os.path.abspath(__file__))

# 切换到当前目录
os.chdir(current_dir)

# 定义请求处理器
class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=current_dir, **kwargs)

# 启动服务器
def start_server():
    print(f"正在启动服务器...")
    print(f"服务器目录: {current_dir}")
    print(f"访问地址: http://localhost:{PORT}/hongbao.html")
    print("\n请确保 dongdong.jpg 照片文件已放置在当前目录中！")
    print("\n按 Ctrl+C 停止服务器")
    
    # 创建服务器
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        # 自动打开浏览器
        webbrowser.open(f'http://localhost:{PORT}/hongbao.html')
        
        try:
            # 启动服务器
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n服务器正在停止...")
            httpd.shutdown()
            print("服务器已停止")

if __name__ == "__main__":
    start_server()