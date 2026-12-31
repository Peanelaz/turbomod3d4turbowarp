proc draw_line_3d x1, y1, z1, x2, y2, z2 {
    local dx = $x1 - cam_x;
    local dy = $y1 - cam_y;
    local dz = $z1 - cam_z;
    local tx = dx * cam_cy - dz * cam_sy;
    local tz = dx * cam_sy + dz * cam_cy;
    local ay = dy * cam_cp - tz * cam_sp;
    local az = dy * cam_sp + tz * cam_cp;
    local ax = tx;
    dx = $x2 - cam_x;
    dy = $y2 - cam_y;
    dz = $z2 - cam_z;
    tx = dx * cam_cy - dz * cam_sy;
    tz = dx * cam_sy + dz * cam_cy;
    local by = dy * cam_cp - tz * cam_sp;
    local bz = dy * cam_sp + tz * cam_cp;
    local bx = tx;
    if az < 4 and bz < 4 { stop_this_script; }
    local t = 0;
    if az < 4 {
        t = (4 - az) / (bz - az);
        ax += (bx - ax) * t;
        ay += (by - ay) * t;
        az = 4;
    } elif bz < 4 {
        t = (4 - bz) / (az - bz);
        bx += (ax - bx) * t;
        by += (ay - by) * t;
        bz = 4;
    }
    local sax = (ax * 240) / az;
    local say_s = (ay * 240) / az;
    local sbx = (bx * 240) / bz;
    local sby_s = (by * 240) / bz;
    if (sax < -248 and sbx < -248) or (sax > 248 and sbx > 248) { stop_this_script; }
    if (say_s < -188 and sby_s < -188) or (say_s > 188 and sby_s > 188) { stop_this_script; }
    goto sax, say_s;
    pen_down;
    goto sbx, sby_s;
    pen_up;
}

proc draw_sky_ground {
    local horiz = (-240 * cam_sp) / cam_cp;
    local y = 162;
    local bot = horiz;
    if bot < -180 { bot = -180; }
    set_pen_size 46;
    if horiz < 182 {
        until y < bot + 22 {
            if y > 90 { set_pen_color 0x4A90D9; }
            elif y > 20 { set_pen_color 0x62AAE5; }
            else { set_pen_color 0x82C4F0; }
            goto -240, y;
            pen_down;
            goto 240, y;
            pen_up;
            y -= 42;
        }
        set_pen_color 0x99D6F7;
        goto -240, bot + 22;
        pen_down;
        goto 240, bot + 22;
        pen_up;
    }
    local top_g = horiz;
    if top_g > 180 { top_g = 180; }
    if horiz > -182 {
        y = -162;
proc draw_line_3d x1, y1, z1, x2, y2, z2 {
    local dx = $x1 - cam_x;
    local dy = $y1 - cam_y;
    local dz = $z1 - cam_z;
    local tx = dx * cam_cy - dz * cam_sy;
    local tz = dx * cam_sy + dz * cam_cy;
    local ay = dy * cam_cp - tz * cam_sp;
    local az = dy * cam_sp + tz * cam_cp;
    local ax = tx;
    dx = $x2 - cam_x;
    dy = $y2 - cam_y;
    dz = $z2 - cam_z;
    tx = dx * cam_cy - dz * cam_sy;
    tz = dx * cam_sy + dz * cam_cy;
    local by = dy * cam_cp - tz * cam_sp;
    local bz = dy * cam_sp + tz * cam_cp;
    local bx = tx;
    if az < 6 and bz < 6 { stop_this_script; }
    local t = 0;
    if az < 6 {
        t = (6 - az) / (bz - az);
        ax += (bx - ax) * t;
        ay += (by - ay) * t;
        az = 6;
    } elif bz < 6 {
        t = (6 - bz) / (az - bz);
        bx += (ax - bx) * t;
        by += (ay - by) * t;
        bz = 6;
    }
    local sax = (ax * 240) / az;
    local say_s = (ay * 240) / az;
    local sbx = (bx * 240) / bz;
    local sby_s = (by * 240) / bz;
    if (sax < -248 and sbx < -248) or (sax > 248 and sbx > 248) { stop_this_script; }
    if (say_s < -188 and sby_s < -188) or (say_s > 188 and sby_s > 188) { stop_this_script; }
    goto sax, say_s;
    pen_down;
    goto sbx, sby_s;
    pen_up;
}

proc draw_sky_blob yaw_d, pit_d, sz, col, horiz {
    local cp = cos($pit_d);
    local dx = sin($yaw_d) * cp;
    local dy = sin($pit_d);
    local dz = cos($yaw_d) * cp;
    local tx = dx * cam_cy - dz * cam_sy;
    local tz = dx * cam_sy + dz * cam_cy;
    local ry = dy * cam_cp - tz * cam_sp;
    local rz = dy * cam_sp + tz * cam_cp;
    if rz <= 0.15 { stop_this_script; }
    local sx = (tx * 240) / rz;
    local sy = (ry * 240) / rz;
    if sy < $horiz + 4 { stop_this_script; }
    if sx < -265 or sx > 265 or sy > 205 { stop_this_script; }
    set_pen_color $col;
    set_pen_size $sz;
    goto sx, sy;
    pen_down;
    pen_up;
}

proc draw_sky_ground {
    local horiz = (-240 * cam_sp) / cam_cp;
    local y = 170;
    local bot = horiz;
    local t = 0;
    local r = 0;
    local g = 0;
    local b = 0;
    if bot < -180 { bot = -180; }
    set_pen_size 24;
    if horiz < 182 {
        until y < bot + 10 {
            t = (170 - y) / 210;
            if t < 0 { t = 0; } elif t > 1 { t = 1; }
            r = round(58 + t * 112);
            g = round(122 + t * 98);
            b = round(212 + t * 40);
            set_pen_color (r * 65536 + g * 256 + b);
            goto -240, y; pen_down; goto 240, y; pen_up;
            y -= 19;
        }
        set_pen_color 0xAAE0FC;
        goto -240, bot + 11; pen_down; goto 240, bot + 11; pen_up;
    }
    local top_g = horiz;
    if top_g > 180 { top_g = 180; }
    if horiz > -182 {
        y = -170;
        until y > top_g - 10 {
            t = (top_g - y) / 200;
            if t < 0 { t = 0; } elif t > 1 { t = 1; }
            r = round(104 - t * 46);
            g = round(176 - t * 42);
            b = round(84 - t * 40);
            set_pen_color (r * 65536 + g * 256 + b);
            goto -240, y; pen_down; goto 240, y; pen_up;
            y += 19;
        }
        set_pen_color 0x6DB558;
        goto -240, top_g - 11; pen_down; goto 240, top_g - 11; pen_up;
    }
    if horiz > -182 and horiz < 182 {
        set_pen_size 3;
        set_pen_color 0xC6ECFF;
        goto -240, horiz + 1; pen_down; goto 240, horiz + 1; pen_up;
    }
    draw_sky_blob 40, 26, 38, 0xFFE680, horiz;
    draw_sky_blob 40, 26, 18, 0xFFF9E0, horiz;
    draw_sky_blob 18, 17, 26, 0xF2F9FF, horiz;
    draw_sky_blob 22, 18, 22, 0xFFFFFF, horiz;
    draw_sky_blob 125, 22, 28, 0xF2F9FF, horiz;
    draw_sky_blob 130, 21, 20, 0xFFFFFF, horiz;
    draw_sky_blob 235, 19, 26, 0xF2F9FF, horiz;
    draw_sky_blob 315, 24, 24, 0xFFFFFF, horiz;
}
