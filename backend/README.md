# Spring Boot 后端 - 信息平权平台

## 技术栈

### 核心框架

- **Java**: JDK 17
- **Spring Boot**: 3.2.2
- **Spring Security**: JWT 认证
- **Spring Data JPA**: PostgreSQL 数据访问
- **Spring Data MongoDB**: MongoDB 数据访问
- **Spring Data Redis**: 缓存管理

### 数据库

- **PostgreSQL**: 15+ (用户、经验分享、评论)
- **MongoDB**: 6+ (技能图谱、成长路径)
- **Redis**: 7+ (缓存、会话)

### 工具库

- **Lombok**: 简化代码
- **MapStruct**: 对象映射
- **JWT (jjwt)**: Token 生成和验证
- **Swagger/OpenAPI**: API 文档

## 快速开始

### 前置要求

- JDK 17+
- Maven 3.8+
- PostgreSQL 15+
- MongoDB 6+
- Redis 7+

### 本地开发

#### 1. 启动数据库服务

```bash
# 使用 Docker 启动
docker-compose up -d

# 或手动启动 PostgreSQL, MongoDB, Redis
```

#### 2. 创建数据库

```sql
-- PostgreSQL
CREATE DATABASE infoequity_dev;
```

```bash
# MongoDB 会自动创建数据库
```

#### 3. 配置环境变量

创建 `.env` 文件：

```env
JWT_SECRET=your-secret-key-min-256-bits
DATABASE_URL=jdbc:postgresql://localhost:5432/infoequity_dev
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
MONGO_URI=mongodb://localhost:27017/infoequity_dev
REDIS_URL=localhost:6379
```

#### 4. 编译和运行

```bash
# 编译
mvn clean install

# 运行
mvn spring-boot:run

# 或使用 jar
java -jar target/infoequity-backend-1.0.0.jar
```

#### 5. 访问应用

- **API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/api-docs
- **Actuator**: http://localhost:8080/actuator/health

## 项目结构

```
backend/
├── src/main/java/com/infoequity/
│   ├── InfoEquityApplication.java       # 主启动类
│   ├── config/                           # 配置类
│   │   ├── SecurityConfig.java           # Spring Security
│   │   ├── MongoConfig.java              # MongoDB
│   │   ├── RedisConfig.java              # Redis
│   │   └── SwaggerConfig.java            # Swagger
│   ├── controller/                       # REST 控制器
│   │   ├── AuthController.java
│   │   ├── UserController.java
│   │   ├── SkillController.java
│   │   ├── ExperienceController.java
│   │   └── CareerPathController.java
│   ├── service/                          # 业务逻辑
│   │   ├── AuthService.java
│   │   ├── UserService.java
│   │   ├── SkillService.java
│   │   ├── ExperienceService.java
│   │   └── CareerPathService.java
│   ├── repository/                       # 数据访问
│   ├── entity/                           # 实体类
│   │   ├── postgres/                     # JPA 实体
│   │   └── mongo/                        # MongoDB 实体
│   ├── dto/                              # DTO
│   │   ├── request/
│   │   ├── response/
│   │   └── mapper/
│   ├── security/                         # 安全组件
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── CustomUserDetailsService.java
│   └── exception/                        # 异常处理
│       └── GlobalExceptionHandler.java
├── src/main/resources/
│   ├── application.yml                   # 主配置
│   ├── application-dev.yml               # 开发环境
│   ├── application-prod.yml              # 生产环境
│   └── logback-spring.xml                # 日志配置
└── pom.xml                               # Maven 配置
```

## API 文档

### 认证接口

#### 注册

```http
POST /api/auth/register
Content-Type: application/json

{
  "studentId": "2021001",
  "email": "user@example.com",
  "password": "SecurePass123",
  "school": "清华大学",
  "major": "计算机科学与技术",
  "grade": 2,
  "interests": ["人工智能", "后端开发"]
}
```

#### 登录

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123"
}

Response:
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "school": "清华大学"
    }
  }
}
```

#### 获取当前用户

```http
GET /api/auth/profile
Authorization: Bearer {token}
```

### 技能接口

#### 获取技能列表

```http
GET /api/skills?page=0&size=10&category=编程技能&difficulty=3
Authorization: Bearer {token}
```

#### 获取技能详情

```http
GET /api/skills/{id}
Authorization: Bearer {token}
```

### 经验分享接口

#### 发布经验

```http
POST /api/experiences
Authorization: Bearer {token}
Content-Type: application/json

{
  "type": "internship",
  "company": "字节跳动",
  "position": "后端开发实习生",
  "content": "实习期间主要学习...",
  "tags": ["后端", "Python"],
  "isAnonymous": false
}
```

#### 点赞经验

```http
POST /api/experiences/{id}/like
Authorization: Bearer {token}
```

## 数据库设计

### PostgreSQL (关系型数据)

#### users 表

- 用户基本信息
- 索引: email, student_id

#### experiences 表

- 经验分享内容
- 索引: user_id, type, created_at

#### comments 表

- 评论数据
- 索引: experience_id

#### likes 表

- 点赞关系
- 唯一约束: (user_id, experience_id)

### MongoDB (文档数据)

#### skills 集合

- 技能信息
- 文本索引: title, description

#### career_paths 集合

- 成长路径
- 嵌套文档: timeline

## 安全机制

### JWT 认证流程

1. 用户登录 → 验证邮箱密码
2. 生成 JWT Token（有效期 7 天）
3. 客户端每次请求携带 Token
4. 服务端验证 Token 有效性
5. 解析用户信息并授权

### 密码加密

- 使用 BCrypt 加密
- 强度: 10 (默认)

### CORS 配置

- 允许来源: 配置的前端域名
- 允许方法: GET, POST, PUT, DELETE
- 允许头部: Authorization, Content-Type

## 缓存策略

### Redis 缓存

```
user:{userId}              # 用户信息, TTL: 1h
skills:category:{cat}      # 技能分类, TTL: 1d
experiences:hot            # 热门经验, TTL: 10m
career-paths:all           # 成长路径, TTL: 1d
```

### 缓存注解

- `@Cacheable`: 查询时缓存
- `@CacheEvict`: 更新时清除缓存
- `@CachePut`: 更新时刷新缓存

## 测试

### 单元测试

```bash
mvn test
```

### 集成测试

```bash
mvn verify
```

### 测试覆盖率

```bash
mvn jacoco:report
```

### 查看报告

打开 `target/site/jacoco/index.html`

## 部署

### Docker 构建

```bash
# 构建镜像
docker build -t infoequity-backend:latest .

# 运行容器
docker run -p 8080:8080 infoequity-backend:latest
```

### Docker Compose

```bash
docker-compose up -d
```

### 生产环境配置

```yaml
spring:
  profiles:
    active: prod

  datasource:
    url: ${DATABASE_URL}
    username: ${DATABASE_USERNAME}
    password: ${DATABASE_PASSWORD}

  data:
    mongodb:
      uri: ${MONGO_URI}

    redis:
      host: ${REDIS_HOST}
      port: ${REDIS_PORT}
      password: ${REDIS_PASSWORD}

jwt:
  secret: ${JWT_SECRET}
  expiration: 604800000
```

## 监控

### Spring Boot Actuator

- `/actuator/health`: 健康检查
- `/actuator/info`: 应用信息
- `/actuator/metrics`: 指标数据

### Prometheus 集成

```xml
<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>
```

访问: `/actuator/prometheus`

## 性能优化

### 数据库优化

- 连接池: HikariCP (最大 20 连接)
- 索引优化: 高频查询字段
- 批量操作: 使用 JpaRepository.saveAll()

### 查询优化

- 避免 N+1: 使用 @EntityGraph
- 分页查询: Spring Data Pagination
- 投影查询: 使用 DTO 投影

### 缓存优化

- 多级缓存: Redis + 本地缓存
- 缓存预热: 应用启动加载热点数据

## 故障排查

### 常见问题

**Q: 数据库连接失败？**
A: 检查数据库服务是否启动，连接配置是否正确

**Q: JWT Token 无效？**
A: 检查 JWT_SECRET 配置，确保 token 未过期

**Q: MongoDB 查询慢？**
A: 检查索引是否创建，使用 explain() 分析查询

### 日志查看

```bash
# 实时日志
tail -f logs/infoequity.log

# 搜索错误
grep ERROR logs/infoequity.log
```

## 相关文档

- [Spring Boot 文档](https://spring.io/projects/spring-boot)
- [Spring Security 文档](https://spring.io/projects/spring-security)
- [Spring Data JPA 文档](https://spring.io/projects/spring-data-jpa)
- [Spring Data MongoDB 文档](https://spring.io/projects/spring-data-mongodb)

## 许可证

MIT
