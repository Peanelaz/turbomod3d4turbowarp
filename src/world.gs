proc add_box cx, cy, cz, hx, hy, hz, c1, c2, c3 {
    add $cx to w_cx;
    add $cy to w_cy;
    add $cz to w_cz;
    add $hx to w_hx;
    add $hy to w_hy;
    add $hz to w_hz;
    add $c1 to w_c1;
    add $c2 to w_c2;
    add $c3 to w_c3;
}

proc init_flatgrass {
    delete w_cx;
    delete w_cy;
    delete w_cz;
    delete w_hx;
    delete w_hy;
    delete w_hz;
    delete w_c1;
    delete w_c2;
    delete w_c3;
    # Entry step
    add_box 0, 2.5, -22, 45, 2.5, 12, 0xB8C0C8, 0x9099A3, 0x76808A;
    # Concrete base deck (split so pillars sort cleanly from 360 deg)
    add_box 0, 5, 20, 135, 5, 30, 0xC4CCD4, 0x9AA3AD, 0x7C858F;
    add_box -90, 5, 80, 45, 5, 30, 0xC0C8D0, 0x9AA3AD, 0x7C858F;
    add_box 0, 5, 80, 45, 5, 30, 0xC8D0D8, 0x9AA3AD, 0x7C858F;
    add_box 90, 5, 80, 45, 5, 30, 0xC0C8D0, 0x9AA3AD, 0x7C858F;
    add_box 0, 5, 140, 135, 5, 30, 0xC4CCD4, 0x9AA3AD, 0x7C858F;
    # Left & Right tall pillars
    add_box -90, 51, 80, 16, 41, 18, 0xB5BEC7, 0x929CA6, 0x737C85;
    add_box 90, 51, 80, 16, 41, 18, 0xB5BEC7, 0x929CA6, 0x737C85;
    # Overhead arch roof (split matching pillars)
    add_box -90, 99, 80, 45, 7, 50, 0xCFD7DF, 0x9EA8B3, 0x7D8690;
    add_box 0, 99, 80, 45, 7, 50, 0xD4DCE4, 0x9EA8B3, 0x7D8690;
    add_box 90, 99, 80, 45, 7, 50, 0xCFD7DF, 0x9EA8B3, 0x7D8690;
    # Starter sandbox crates/blocks on grass
    add_box -180, 10, -40, 18, 10, 18, 0xD69A56, 0xB87E3E, 0x96632C;
    add_box -180, 20, 15, 18, 20, 18, 0xB0B8C0, 0x8B949E, 0x6E7780;
    add_box 180, 14, -20, 20, 14, 20, 0xD69A56, 0xB87E3E, 0x96632C;
}

proc set_q idx, x, y, z {
    qx[$idx] = $x;
    qy[$idx] = $y;
    qz[$idx] = $z;
}

proc push_box bidx {
    local cx = w_cx[$bidx];
    local cy = w_cy[$bidx];
    local cz = w_cz[$bidx];
    local hx = w_hx[$bidx];
    local hy = w_hy[$bidx];
    local hz = w_hz[$bidx];
    local dx = cx - cam_x;
    local dy = cy - cam_y;
    local dz = cz - cam_z;
    local tx = dx * cam_cy - dz * cam_sy;
    local tz = dx * cam_sy + dz * cam_cy;
    local rz = dy * cam_sp + tz * cam_cp;
    local rad = hx + hy + hz;
    if rz + rad < 4 { stop_this_script; }
    if (abs(tx) - rad) > (rz + rad) * 2.0 { stop_this_script; }
    local fd = 0;
    if cam_y > cy + hy {
        set_q 1, cx - hx, cy + hy, cz - hz;
        set_q 2, cx + hx, cy + hy, cz - hz;
        set_q 3, cx + hx, cy + hy, cz + hz;
        set_q 4, cx - hx, cy + hy, cz + hz;
        fd = dx * dx + (cy + hy - cam_y) * (cy + hy - cam_y) + dz * dz;
        emit_world_quad fd, w_c1[$bidx];
    } elif cam_y < cy - hy {
        set_q 1, cx - hx, cy - hy, cz + hz;
        set_q 2, cx + hx, cy - hy, cz + hz;
        set_q 3, cx + hx, cy - hy, cz - hz;
        set_q 4, cx - hx, cy - hy, cz - hz;
        fd = dx * dx + (cy - hy - cam_y) * (cy - hy - cam_y) + dz * dz;
        emit_world_quad fd, w_c3[$bidx];
    }
    if cam_z < cz - hz {
        set_q 1, cx - hx, cy - hy, cz - hz;
        set_q 2, cx + hx, cy - hy, cz - hz;
        set_q 3, cx + hx, cy + hy, cz - hz;
        set_q 4, cx - hx, cy + hy, cz - hz;
        fd = dx * dx + dy * dy + (cz - hz - cam_z) * (cz - hz - cam_z);
        emit_world_quad fd, w_c2[$bidx];
    } elif cam_z > cz + hz {
        set_q 1, cx + hx, cy - hy, cz + hz;
        set_q 2, cx - hx, cy - hy, cz + hz;
        set_q 3, cx - hx, cy + hy, cz + hz;
        set_q 4, cx + hx, cy + hy, cz + hz;
        fd = dx * dx + dy * dy + (cz + hz - cam_z) * (cz + hz - cam_z);
        emit_world_quad fd, w_c2[$bidx];
    }
    if cam_x < cx - hx {
        set_q 1, cx - hx, cy - hy, cz + hz;
        set_q 2, cx - hx, cy - hy, cz - hz;
        set_q 3, cx - hx, cy + hy, cz - hz;
        set_q 4, cx - hx, cy + hy, cz + hz;
        fd = (cx - hx - cam_x) * (cx - hx - cam_x) + dy * dy + dz * dz;
        emit_world_quad fd, w_c3[$bidx];
    } elif cam_x > cx + hx {
        set_q 1, cx + hx, cy - hy, cz - hz;
        set_q 2, cx + hx, cy - hy, cz + hz;
        set_q 3, cx + hx, cy + hy, cz + hz;
        set_q 4, cx + hx, cy + hy, cz - hz;
        fd = (cx + hx - cam_x) * (cx + hx - cam_x) + dy * dy + dz * dz;
        emit_world_quad fd, w_c3[$bidx];
    }
}

proc render_world {
    local nb = length w_cx;
    local i = 1;
    repeat nb {
        push_box i;
        i += 1;
    }
    sort_faces;
    draw_all_faces;
}
