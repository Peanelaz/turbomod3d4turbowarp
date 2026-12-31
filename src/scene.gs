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
        until y > top_g - 22 {
            if y < -90 { set_pen_color 0x2F6B21; }
            elif y < -20 { set_pen_color 0x397E29; }
            else { set_pen_color 0x449131; }
            goto -240, y;
            pen_down;
            goto 240, y;
            pen_up;
            y += 42;
        }
        set_pen_color 0x4EA339;
        goto -240, top_g - 22;
        pen_down;
        goto 240, top_g - 22;
        pen_up;
    }
    if horiz > -182 and horiz < 182 {
        set_pen_size 4;
        set_pen_color 0xBCE8FF;
        goto -240, horiz + 1;
        pen_down;
        goto 240, horiz + 1;
        pen_up;
    }
}

proc draw_ground_grid {
    local gx0 = round(cam_x / 80) * 80;
    local gz0 = round(cam_z / 80) * 80;
    local offset = -320;
    set_pen_color 0x4BA237;
    set_pen_size 1.5;
    repeat 9 {
        draw_line_3d gx0 + offset, 0, gz0 - 320, gx0 + offset, 0, gz0 + 320;
        draw_line_3d gx0 - 320, 0, gz0 + offset, gx0 + 320, 0, gz0 + offset;
        offset += 80;
    }
}

proc draw_viewmodel {
    local bx = cos(bob_t * 0.5) * 3;
    local by = abs(sin(bob_t * 0.5)) * -4;
    set_pen_color 0x242933;
    set_pen_size 22;
    goto 215 + bx, -185 + by;
    pen_down;
    goto 138 + bx, -112 + by;
    pen_up;
    set_pen_color 0x3B4454;
    set_pen_size 14;
    goto 192 + bx, -162 + by;
    pen_down;
    goto 126 + bx, -98 + by;
    pen_up;
    set_pen_color 0x1CC8FF;
    set_pen_size 10;
    goto 154 + bx, -126 + by;
    pen_down;
    goto 132 + bx, -104 + by;
    pen_up;
    set_pen_color 0xB8F2FF;
    set_pen_size 4;
    goto 152 + bx, -124 + by;
    pen_down;
    goto 134 + bx, -106 + by;
    pen_up;
    set_pen_color 0x7E8B9E;
    set_pen_size 4;
    goto 124 + bx, -96 + by;
    pen_down;
    goto 110 + bx, -88 + by;
    pen_up;
    goto 124 + bx, -96 + by;
    pen_down;
    goto 118 + bx, -78 + by;
    pen_up;
    set_pen_color 0x00E5FF;
    set_pen_size 5;
    goto 110 + bx, -88 + by;
    pen_down;
    pen_up;
    goto 118 + bx, -78 + by;
    pen_down;
    pen_up;
}
