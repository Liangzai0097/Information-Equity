#!/bin/bash

# 信息平权平台 - 一键启动脚本
# 使用方法: ./start.sh [web|mp|backend|all]

set -e

echo "🚀 信息平权平台启动脚本"
echo "================================"

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 打印函数
print_success() { echo -e "${GREEN}✅ $1${NC}"; }
print_info() { echo -e "${BLUE}ℹ️  $1${NC}"; }
print_warning() { echo -e "${YELLOW}⚠️  $1${NC}"; }
print_error() { echo -e "${RED}❌ $1${NC}"; }

# 检查命令是否存在
check_command() {
    if ! command -v $1 &> /dev/null; then
        print_error "$1 未安装，请先安装 $1"
        exit 1
    fi
}

# 安装依赖
install_dependencies() {
    print_info "正在安装项目依赖..."
    
    if [ ! -d "node_modules" ]; then
        print_info "安装根目录依赖..."
        npm install --legacy-peer-deps || {
            print_warning "npm install 失败，尝试使用 yarn..."
            yarn install --ignore-engines || {
                print_error "依赖安装失败"
                exit 1
            }
        }
        print_success "依赖安装完成"
    else
        print_info "依赖已安装，跳过"
    fi
}

# 启动 Web 应用
start_web() {
    print_info "启动 Web 应用..."
    cd web-frontend
    
    if [ ! -d "node_modules" ]; then
        print_info "安装 Web 应用依赖..."
        npm install --legacy-peer-deps || yarn install --ignore-engines
    fi
    
    print_success "正在启动 Next.js 开发服务器..."
    print_info "访问地址: http://localhost:3000"
    
    npm run dev &
    WEB_PID=$!
    echo $WEB_PID > /tmp/infoequity-web.pid
    
    cd ..
}

# 启动小程序
start_mp() {
    print_info "启动微信小程序..."
    cd mini-program
    
    if [ ! -d "node_modules" ]; then
        print_info "安装小程序依赖..."
        npm install --legacy-peer-deps || yarn install --ignore-engines
    fi
    
    print_success "正在编译小程序..."
    npm run dev:weapp &
    MP_PID=$!
    echo $MP_PID > /tmp/infoequity-mp.pid
    
    print_info "小程序已编译到 dist 目录"
    print_info "请在微信开发者工具中导入 mini-program/dist 目录"
    
    cd ..
}

# 启动后端
start_backend() {
    print_info "启动 Spring Boot 后端..."
    cd backend
    
    # 检查 Maven
    check_command mvn
    
    # 检查是否需要编译
    if [ ! -f "target/infoequity-backend-1.0.0.jar" ]; then
        print_info "编译后端项目..."
        mvn clean package -DskipTests -q
    fi
    
    print_success "正在启动 Spring Boot..."
    print_info "访问地址: http://localhost:8080"
    print_info "Swagger UI: http://localhost:8080/swagger-ui.html"
    
    java -jar target/infoequity-backend-1.0.0.jar &
    BACKEND_PID=$!
    echo $BACKEND_PID > /tmp/infoequity-backend.pid
    
    cd ..
}

# 停止所有服务
stop_all() {
    print_info "停止所有服务..."
    
    if [ -f /tmp/infoequity-web.pid ]; then
        kill $(cat /tmp/infoequity-web.pid) 2>/dev/null || true
        rm /tmp/infoequity-web.pid
    fi
    
    if [ -f /tmp/infoequity-mp.pid ]; then
        kill $(cat /tmp/infoequity-mp.pid) 2>/dev/null || true
        rm /tmp/infoequity-mp.pid
    fi
    
    if [ -f /tmp/infoequity-backend.pid ]; then
        kill $(cat /tmp/infoequity-backend.pid) 2>/dev/null || true
        rm /tmp/infoequity-backend.pid
    fi
    
    print_success "所有服务已停止"
}

# 主函数
main() {
    # 检查 Node.js
    check_command node
    check_command npm
    
    # 安装依赖
    install_dependencies
    
    # 根据参数启动不同服务
    case "${1:-web}" in
        web)
            start_web
            print_success "Web 应用已启动！"
            echo ""
            echo "🌐 访问地址: http://localhost:3000"
            echo "📖 按 Ctrl+C 停止服务"
            wait $WEB_PID
            ;;
        mp)
            start_mp
            print_success "小程序已启动！"
            echo ""
            echo "📱 请在微信开发者工具中导入 mini-program/dist 目录"
            echo "📖 按 Ctrl+C 停止服务"
            wait $MP_PID
            ;;
        backend)
            start_backend
            print_success "后端服务已启动！"
            echo ""
            echo "🔌 API 地址: http://localhost:8080"
            echo "📚 Swagger UI: http://localhost:8080/swagger-ui.html"
            echo "📖 按 Ctrl+C 停止服务"
            wait $BACKEND_PID
            ;;
        all)
            start_backend
            sleep 5
            start_web
            print_success "所有服务已启动！"
            echo ""
            echo "🌐 Web 应用: http://localhost:3000"
            echo "🔌 后端 API: http://localhost:8080"
            echo "📚 Swagger UI: http://localhost:8080/swagger-ui.html"
            echo ""
            echo "📖 按 Ctrl+C 停止所有服务"
            wait
            ;;
        stop)
            stop_all
            ;;
        *)
            print_error "未知参数: $1"
            echo "使用方法: ./start.sh [web|mp|backend|all|stop]"
            exit 1
            ;;
    esac
}

# 捕获退出信号
trap 'print_warning "正在停止服务..."; stop_all; exit 0' INT TERM

# 运行主函数
main "$@"