package com.flower.filter;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.flower.entity.R;
import com.flower.util.CurrentUserHolder;
import com.flower.util.JwtUtil;
import org.springframework.stereotype.Component;

import javax.annotation.Resource;
import javax.servlet.*;
import javax.servlet.annotation.WebFilter;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Arrays;
import java.util.List;

@Component
@WebFilter(urlPatterns = "/*")
public class JwtAuthFilter implements Filter {

    @Resource
    private JwtUtil jwtUtil;

    private final ObjectMapper objectMapper = new ObjectMapper();

    /** 无需认证的公开路径 */
    private static final List<String> PUBLIC_PATHS = Arrays.asList(
            "/user/login",
            "/user/register",
            "/product/list",
            "/product/detail",
            "/product/recommend",
            "/product/lowStock",
            "/category/list",
            "/category/tree",
            "/topic/list",
            "/topic/detail",
            "/topic/products",
            "/review/product",
            "/custom/material/list"
    );

    /** 允许跨域的 OPTIONS 请求直接放行 */
    private static final List<String> CORS_PATHS = Arrays.asList(
            "/user/login",
            "/user/register",
            "/product/",
            "/topic/",
            "/category/",
            "/review/product/",
            "/custom/material/"
    );

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest httpRequest = (HttpServletRequest) request;
        HttpServletResponse httpResponse = (HttpServletResponse) response;

        String uri = httpRequest.getRequestURI();
        String method = httpRequest.getMethod();

        // OPTIONS 预检请求直接放行
        if ("OPTIONS".equalsIgnoreCase(method)) {
            chain.doFilter(request, response);
            return;
        }

        // 公开路径直接放行
        if (isPublicPath(uri)) {
            chain.doFilter(request, response);
            return;
        }

        // 需要认证的路径：验证 JWT
        String authHeader = httpRequest.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            sendError(httpResponse, 401, "未登录或Token已过期");
            return;
        }

        String token = authHeader.substring(7);
        if (!jwtUtil.validateToken(token)) {
            sendError(httpResponse, 401, "Token无效或已过期，请重新登录");
            return;
        }

        // 提取 userId 并放入 ThreadLocal
        Long userId = jwtUtil.getUserId(token);
        CurrentUserHolder.set(userId);

        try {
            chain.doFilter(request, response);
        } finally {
            // 请求结束后必须清理 ThreadLocal，防止内存泄漏
            CurrentUserHolder.remove();
        }
    }

    private boolean isPublicPath(String uri) {
        for (String path : PUBLIC_PATHS) {
            if (uri.startsWith(path)) {
                // 精确匹配 GET 请求（公开读操作）
                return true;
            }
        }
        return false;
    }

    private void sendError(HttpServletResponse response, int code, String msg) throws IOException {
        response.setStatus(200);
        response.setContentType("application/json;charset=UTF-8");
        response.setCharacterEncoding("UTF-8");
        R r = new R();
        r.setCode(code);
        r.setMsg(msg);
        response.getWriter().write(objectMapper.writeValueAsString(r));
    }

    @Override
    public void init(FilterConfig filterConfig) {}

    @Override
    public void destroy() {}
}
