package com.flower.util;

/**
 * 当前登录用户 ThreadLocal 持有者
 */
public class CurrentUserHolder {

    private static final ThreadLocal<Long> USER_HOLDER = new ThreadLocal<>();

    public static void set(Long userId) {
        USER_HOLDER.set(userId);
    }

    public static Long get() {
        return USER_HOLDER.get();
    }

    public static void remove() {
        USER_HOLDER.remove();
    }
}
