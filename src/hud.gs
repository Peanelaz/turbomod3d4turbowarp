proc draw_seg_digit dig, x, y, s {
    local d = $dig;
    local sx = $x;
    local sy = $y;
    local sz = $s;
    if d == 0 or d == 2 or d == 3 or d == 5 or d == 6 or d == 7 or d == 8 or d == 9 {
        goto sx, sy + sz * 2; pen_down; goto sx + sz, sy + sz * 2; pen_up;
    }
    if d == 0 or d == 1 or d == 2 or d == 3 or d == 4 or d == 7 or d == 8 or d == 9 {
        goto sx + sz, sy + sz * 2; pen_down; goto sx + sz, sy + sz; pen_up;
    }
    if d == 0 or d == 1 or d == 3 or d == 4 or d == 5 or d == 6 or d == 7 or d == 8 or d == 9 {
        goto sx + sz, sy + sz; pen_down; goto sx + sz, sy; pen_up;
    }
    if d == 0 or d == 2 or d == 3 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy; pen_down; goto sx + sz, sy; pen_up;
    }
    if d == 0 or d == 2 or d == 6 or d == 8 {
        goto sx, sy + sz; pen_down; goto sx, sy; pen_up;
    }
    if d == 0 or d == 4 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy + sz * 2; pen_down; goto sx, sy + sz; pen_up;
    }
    if d == 2 or d == 3 or d == 4 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy + sz; pen_down; goto sx + sz, sy + sz; pen_up;
    }
}

proc draw_num val, x, y, s {
    local n = round($val);
    if n < 0 { n = 0; }
    local str = "" & n;
    local len_s = length str;
    local i = 1;
    local cx = $x;
    repeat len_s {
        draw_seg_digit (str[i] + 0), cx, $y, $s;
        cx += $s * 1.65;
        i += 1;
    }
}

proc draw_pill x1, x2, y, sz, col {
proc draw_seg_digit dig, x, y, s {
    local d = $dig;
    local sx = $x;
    local sy = $y;
    local sz = $s;
    if d == 0 or d == 2 or d == 3 or d == 5 or d == 6 or d == 7 or d == 8 or d == 9 {
        goto sx, sy + sz * 2; pen_down; goto sx + sz, sy + sz * 2; pen_up;
    }
    if d == 0 or d == 1 or d == 2 or d == 3 or d == 4 or d == 7 or d == 8 or d == 9 {
        goto sx + sz, sy + sz * 2; pen_down; goto sx + sz, sy + sz; pen_up;
    }
    if d == 0 or d == 1 or d == 3 or d == 4 or d == 5 or d == 6 or d == 7 or d == 8 or d == 9 {
        goto sx + sz, sy + sz; pen_down; goto sx + sz, sy; pen_up;
    }
    if d == 0 or d == 2 or d == 3 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy; pen_down; goto sx + sz, sy; pen_up;
    }
    if d == 0 or d == 2 or d == 6 or d == 8 {
        goto sx, sy + sz; pen_down; goto sx, sy; pen_up;
    }
    if d == 0 or d == 4 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy + sz * 2; pen_down; goto sx, sy + sz; pen_up;
    }
    if d == 2 or d == 3 or d == 4 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy + sz; pen_down; goto sx + sz, sy + sz; pen_up;
    }
}

proc draw_num val, x, y, s {
    local n = round($val);
    if n < 0 { n = 0; }
    local str = "" & n;
    local len_s = length str;
    local i = 1;
    local cx = $x;
    repeat len_s {
        draw_seg_digit (str[i] + 0), cx, $y, $s;
        cx += $s * 1.65;
        i += 1;
    }
}

proc draw_pill x1, x2, y, sz, col {
    set_pen_color $col;
    set_pen_size $sz;
    goto $x1, $y;
    pen_down;
    goto $x2, $y;
    pen_up;
}

proc draw_ring cx, cy, rad {
    local a = 0;
    goto $cx + $rad, $cy;
    pen_down;
    repeat 16 {
        a += 22.5;
proc draw_seg_digit dig, x, y, s {
    local d = $dig;
    local sx = $x;
    local sy = $y;
    local sz = $s;
    if d == 0 or d == 2 or d == 3 or d == 5 or d == 6 or d == 7 or d == 8 or d == 9 {
        goto sx, sy + sz * 2; pen_down; goto sx + sz, sy + sz * 2; pen_up;
    }
    if d == 0 or d == 1 or d == 2 or d == 3 or d == 4 or d == 7 or d == 8 or d == 9 {
        goto sx + sz, sy + sz * 2; pen_down; goto sx + sz, sy + sz; pen_up;
    }
    if d == 0 or d == 1 or d == 3 or d == 4 or d == 5 or d == 6 or d == 7 or d == 8 or d == 9 {
        goto sx + sz, sy + sz; pen_down; goto sx + sz, sy; pen_up;
    }
    if d == 0 or d == 2 or d == 3 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy; pen_down; goto sx + sz, sy; pen_up;
    }
    if d == 0 or d == 2 or d == 6 or d == 8 {
        goto sx, sy + sz; pen_down; goto sx, sy; pen_up;
    }
    if d == 0 or d == 4 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy + sz * 2; pen_down; goto sx, sy + sz; pen_up;
    }
    if d == 2 or d == 3 or d == 4 or d == 5 or d == 6 or d == 8 or d == 9 {
        goto sx, sy + sz; pen_down; goto sx + sz, sy + sz; pen_up;
    }
}

proc draw_num val, x, y, s {
    local n = round($val);
    if n < 0 { n = 0; }
    local str = "" & n;
    local len_s = length str;
    local i = 1;
    local cx = $x;
    repeat len_s {
        draw_seg_digit (str[i] + 0), cx, $y, $s;
        cx += $s * 1.65;
        i += 1;
    }
}

proc draw_pill x1, x2, y, sz, col {
    set_pen_color $col;
    set_pen_size $sz;
    goto $x1, $y;
    pen_down;
    goto $x2, $y;
    pen_up;
}

proc draw_ring cx, cy, rad {
    local a = 0;
    goto $cx + $rad, $cy;
    pen_down;
    repeat 16 {
        a += 22.5;
        goto $cx + cos(a) * $rad, $cy + sin(a) * $rad;
    }
    pen_up;
}

proc draw_hud {
    # Center crosshair
    set_pen_color 0x161B22;
    set_pen_size 4;
    goto -6, 0; pen_down; goto 6, 0; pen_up;
    goto 0, -6; pen_down; goto 0, 6; pen_up;
    set_pen_color 0xFFFFFF;
    set_pen_size 1.8;
    goto -5, 0; pen_down; goto 5, 0; pen_up;
    goto 0, -5; pen_down; goto 0, 5; pen_up;
    # Top-left FPS badge
    draw_pill -222, -142, 161, 20, 0x182028;
    set_pen_color 0x4CE07A;
    set_pen_size 2;
    draw_num fps_val, -222, 155, 6;
    # FLY indicator when noclip active
    if p_noclip == 1 {
        draw_pill -118, -88, 161, 20, 0x008CB3;
        set_pen_color 0xFFFFFF;
        set_pen_size 2;
        goto -118, 155; pen_down; goto -118, 167; goto -111, 167; pen_up;
        goto -118, 161; pen_down; goto -112, 161; pen_up;
        goto -106, 167; pen_down; goto -106, 155; goto -99, 155; pen_up;
        goto -95, 167; pen_down; goto -91, 161; goto -87, 167; pen_up;
        goto -91, 161; pen_down; goto -91, 155; pen_up;
    }
    # Top-right PC / MOB toggle button
    draw_pill 188, 224, 161, 20, 0x182028;
    set_pen_color 0xE2ECF5;
    set_pen_size 2;
    if is_mob == 1 {
        goto 190, 155; pen_down; goto 190, 167; goto 195, 160; goto 200, 167; goto 200, 155; pen_up;
        goto 205, 155; pen_down; goto 205, 167; goto 212, 167; goto 212, 155; goto 205, 155; pen_up;
        goto 217, 155; pen_down; goto 217, 167; goto 223, 167; goto 223, 161; goto 217, 161; pen_up;
        goto 217, 155; pen_down; goto 224, 155; goto 224, 161; pen_up;
    } else {
        goto 196, 155; pen_down; goto 196, 167; goto 203, 167; goto 203, 161; goto 196, 161; pen_up;
        goto 216, 167; pen_down; goto 208, 167; goto 208, 155; goto 216, 155; pen_up;
    }
    # Mobile single-touch overlay
    if is_mob == 1 {
        set_pen_color 0xFFFFFF;
        set_pen_size 2;
        draw_ring -172, -108, 42;
        set_pen_color 0x7CE6FF;
        set_pen_size 26;
        goto -172 + joy_dx * 30, -108 + joy_dy * 30;
        pen_down;
        pen_up;
        draw_pill 182, 220, -137, 36, 0x22303D;
        set_pen_color 0xFFFFFF;
        set_pen_size 2.5;
        goto 186, -130; pen_down; goto 194, -130; pen_up;
        goto 191, -130; pen_down; goto 191, -144; goto 186, -144; goto 186, -140; pen_up;
        goto 198, -144; pen_down; goto 198, -130; goto 203, -137; goto 208, -130; goto 208, -144; pen_up;
        goto 213, -144; pen_down; goto 213, -130; goto 219, -130; goto 219, -137; goto 213, -137; pen_up;
        if p_noclip == 1 { draw_pill 182, 220, -83, 36, 0x008CB3; }
        else { draw_pill 182, 220, -83, 36, 0x22303D; }
        set_pen_color 0xFFFFFF;
        set_pen_size 2.5;
        goto 188, -90; pen_down; goto 188, -76; goto 195, -76; pen_up;
        goto 188, -83; pen_down; goto 194, -83; pen_up;
        goto 200, -76; pen_down; goto 200, -90; goto 207, -90; pen_up;
        goto 212, -76; pen_down; goto 216, -83; goto 220, -76; pen_up;
        goto 216, -83; pen_down; goto 216, -90; pen_up;
    }
}
    goto 212, -76; pen_down; goto 216, -83; goto 220, -76; pen_up;
        goto 216, -83; pen_down; goto 216, -90; pen_up;
    }
}
, -137; goto 208, -130; goto 208, -144; pen_up;
        goto 213, -144; pen_down; goto 213, -130; goto 219, -130; goto 219, -137; goto 213, -137; pen_up;
        if p_noclip == 1 { draw_pill 182, 220, -83, 36, 0x008CB3; }
        else { draw_pill 182, 220, -83, 36, 0x22303D; }
        set_pen_color 0xFFFFFF;
        set_pen_size 2.5;
        goto 188, -90; pen_down; goto 188, -76; goto 195, -76; pen_up;
        goto 188, -83; pen_down; goto 194, -83; pen_up;
        goto 200, -76; pen_down; goto 200, -90; goto 207, -90; pen_up;
        goto 212, -76; pen_down; goto 216, -83; goto 220, -76; pen_up;
        goto 216, -83; pen_down; goto 216, -90; pen_up;
    }
}
