proc draw_ground_grid {
    local step = 80;
    if cam_y > 140 { step = 160; }
    if cam_y > 320 { step = 320; }
    local gx0 = round(cam_x / step) * step;
    local gz0 = round(cam_z / step) * step;
    local span = step * 6;
    local offset = -span;
    set_pen_color 0x4EA33A;
    set_pen_size 1.4;
    repeat 13 {
        draw_line_3d gx0 + offset, 0, gz0 - span, gx0 + offset, 0, gz0 + span;
        draw_line_3d gx0 - span, 0, gz0 + offset, gx0 + span, 0, gz0 + offset;
        offset += step;
    }
}

proc draw_viewmodel {
    local bx = cos(bob_t * 0.5) * 2.8;
    local by = abs(sin(bob_t * 0.5)) * -3.5;
    set_pen_color 0x1D222B;
    set_pen_size 20;
    goto 168 + bx, -184 + by;
    pen_down;
    goto 98 + bx, -118 + by;
    pen_up;
    set_pen_color 0x3A4556;
    set_pen_size 13;
    goto 152 + bx, -168 + by;
    pen_down;
    goto 88 + bx, -106 + by;
    pen_up;
    set_pen_color 0x12C2FF;
    set_pen_size 9;
    goto 116 + bx, -134 + by;
    pen_down;
    goto 94 + bx, -112 + by;
    pen_up;
    set_pen_color 0xBEF4FF;
    set_pen_size 3.5;
    goto 114 + bx, -132 + by;
    pen_down;
    goto 96 + bx, -114 + by;
    pen_up;
    set_pen_color 0x7A879B;
    set_pen_size 3.5;
    goto 86 + bx, -104 + by;
    pen_down;
    goto 71 + bx, -95 + by;
    pen_up;
    goto 86 + bx, -104 + by;
    pen_down;
    goto 80 + bx, -84 + by;
    pen_up;
    set_pen_color 0x00EAFF;
    set_pen_size 5;
    goto 71 + bx, -95 + by; pen_down; pen_up;
    goto 80 + bx, -84 + by; pen_down; pen_up;
}
