#!/bin/bash
set -e

echo "🚀 信息平权平台一键部署脚本"
echo "================================"

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}步骤 1/4: 构建 Web 前端...${NC}"
cd web-frontend
npm run build
cd ..
echo -e "${GREEN}✓ Web 前端构建完成${NC}"

echo -e "${YELLOW}步骤 2/4: 构建小程序...${NC}"
cd mini-program
npm run build:weapp || echo -e "${YELLOW}⚠ 小程序构建失败，继续部署其他服务${NC}"
cd ..

echo -e "${YELLOW}步骤 3/4: 启动后端服务...${NC}"
cd backend
# 检查 Docker 是否运行
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}✗ Docker 未运行，请先启动 Docker Desktop${NC}"
    exit 1
fi

# 启动服务
docker-compose down 2>/dev/null || true
docker-compose up -d --build
cd ..
echo -e "${GREEN}✓ 后端服务启动完成${NC}"

echo -e "${YELLOW}步骤 4/4: 检查服务状态...${NC}"
sleep 5

# 检查后端健康状态
if curl -s http://localhost:8080/actuator/health > /dev/null; then
    echo -e "${GREEN}✓ 后端服务运行正常${NC}"
else
    echo -e "${YELLOW}⚠ 后端服务启动中，请稍后再检查${NC}"
fi

echo ""
echo "================================"
echo -e "${GREEN}🎉 部署完成！${NC}"
echo ""
echo "服务访问地址:"
echo "  • Web 前端: http://localhost:3000 (需单独启动)"
echo "  • 后端 API: http://localhost:8080"
echo "  • API 文档: http://localhost:8080/swagger-ui.html"
echo "  • 健康检查: http://localhost:8080/actuator/health"
echo ""
echo "小程序:"
echo "  请使用微信开发者工具导入 mini-program/dist 目录"
echo ""
echo "常用命令:"
echo "  查看日志: cd backend && docker-compose logs -f"
echo "  停止服务: cd backend && docker-compose down"
echo "  重启服务: cd backend && docker-compose restart"
