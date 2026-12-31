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
proc add_box cx, cy, cz, hx, hy, hz, c1, c2, c3, ecol, btype {
    add $cx to w_cx;
    add $cy to w_cy;
    add $cz to w_cz;
    add $hx to w_hx;
    add $hy to w_hy;
    add $hz to w_hz;
    add $c1 to w_c1;
    add $c2 to w_c2;
    add $c3 to w_c3;
    add $ecol to w_edge;
    add $btype to w_type;
}

proc init_flatgrass {
    delete w_cx; delete w_cy; delete w_cz;
    delete w_hx; delete w_hy; delete w_hz;
    delete w_c1; delete w_c2; delete w_c3;
    delete w_edge; delete w_type;
    # Entry step
    add_box 0, 2.5, -22, 45, 2.5, 12, 0xC4CCD4, 0x99A3AD, 0x7A838D, 0x56606A, 0;
    # Concrete base deck (seamless architectural slabs)
    add_box 0, 5, 20, 135, 5, 30, 0xCCD4DC, 0x9AA3AD, 0x7D8690, 0xAAB3BD, 1;
    add_box -90, 5, 80, 45, 5, 30, 0xC8D0D8, 0x9AA3AD, 0x7D8690, 0xAAB3BD, 1;
    add_box 0, 5, 80, 45, 5, 30, 0xCFD7DF, 0x9AA3AD, 0x7D8690, 0xAAB3BD, 1;
    add_box 90, 5, 80, 45, 5, 30, 0xC8D0D8, 0x9AA3AD, 0x7D8690, 0xAAB3BD, 1;
    add_box 0, 5, 140, 135, 5, 30, 0xCCD4DC, 0x9AA3AD, 0x7D8690, 0xAAB3BD, 1;
    # Left & Right pillars + bases
    add_box -90, 13, 80, 20, 3, 22, 0xA8B2BC, 0x848E98, 0x6A737D, 0x525B64, 0;
    add_box 90, 13, 80, 20, 3, 22, 0xA8B2BC, 0x848E98, 0x6A737D, 0x525B64, 0;
    add_box -90, 54, 80, 16, 38, 18, 0xBAC3CC, 0x949EA8, 0x757E88, 0x555E68, 0;
    add_box 90, 54, 80, 16, 38, 18, 0xBAC3CC, 0x949EA8, 0x757E88, 0x555E68, 0;
    # Overhead arch roof (seamless light concrete)
    add_box -90, 99, 80, 45, 7, 50, 0xD8E0E8, 0xA4AEB8, 0x828B95, 0xB4BDC7, 1;
    add_box 0, 99, 80, 45, 7, 50, 0xDCE4EC, 0xA4AEB8, 0x828B95, 0xB4BDC7, 1;
    add_box 90, 99, 80, 45, 7, 50, 0xD8E0E8, 0xA4AEB8, 0x828B95, 0xB4BDC7, 1;
    # Wooden crates & concrete blocks
    add_box -180, 10, -40, 18, 10, 18, 0xDC9E58, 0xBE813E, 0x9A632A, 0x5E3B18, 2;
    add_box -180, 20, 15, 18, 20, 18, 0xB4BCC4, 0x8F98A2, 0x707983, 0x4E5660, 0;
    add_box 180, 14, -20, 20, 14, 20, 0xDC9E58, 0xBE813E, 0x9A632A, 0x5E3B18, 2;
    # Distant flatgrass perimeter landmarks for depth
    add_box 0, 24, 620, 320, 24, 20, 0x828C96, 0x6A737D, 0x565F68, 0x434B53, 0;
    add_box -580, 18, 120, 20, 18, 240, 0x828C96, 0x6A737D, 0x565F68, 0x434B53, 0;
    add_box 580, 18, 120, 20, 18, 240, 0x828C96, 0x6A737D, 0x565F68, 0x434B53, 0;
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
    if rz + rad < 6 { stop_this_script; }
    if (abs(tx) - rad) > (rz + rad) * 2.0 { stop_this_script; }
    local ecol = w_edge[$bidx];
    local ft = 0;
    if w_type[$bidx] == 2 { ft = 1; }
    local fd = 0;
    if cam_y > cy + hy {
        set_q 1, cx - hx, cy + hy, cz - hz;
        set_q 2, cx + hx, cy + hy, cz - hz;
        set_q 3, cx + hx, cy + hy, cz + hz;
        set_q 4, cx - hx, cy + hy, cz + hz;
        fd = dx * dx + (cy + hy - cam_y) * (cy + hy - cam_y) + dz * dz;
        emit_world_quad fd, w_c1[$bidx], ecol, ft;
    } elif cam_y < cy - hy {
        set_q 1, cx - hx, cy - hy, cz + hz;
        set_q 2, cx + hx, cy - hy, cz + hz;
        set_q 3, cx + hx, cy - hy, cz - hz;
        set_q 4, cx - hx, cy - hy, cz - hz;
        fd = dx * dx + (cy - hy - cam_y) * (cy - hy - cam_y) + dz * dz;
        emit_world_quad fd, w_c3[$bidx], ecol, ft;
    }
    if cam_z < cz - hz {
        set_q 1, cx - hx, cy - hy, cz - hz;
        set_q 2, cx + hx, cy - hy, cz - hz;
        set_q 3, cx + hx, cy + hy, cz - hz;
        set_q 4, cx - hx, cy + hy, cz - hz;
        fd = dx * dx + dy * dy + (cz - hz - cam_z) * (cz - hz - cam_z);
        emit_world_quad fd, w_c2[$bidx], ecol, ft;
    } elif cam_z > cz + hz {
        set_q 1, cx + hx, cy - hy, cz + hz;
        set_q 2, cx - hx, cy - hy, cz + hz;
        set_q 3, cx - hx, cy + hy, cz + hz;
        set_q 4, cx + hx, cy + hy, cz + hz;
        fd = dx * dx + dy * dy + (cz + hz - cam_z) * (cz + hz - cam_z);
        emit_world_quad fd, w_c2[$bidx], ecol, ft;
    }
    if cam_x < cx - hx {
        set_q 1, cx - hx, cy - hy, cz + hz;
        set_q 2, cx - hx, cy - hy, cz - hz;
        set_q 3, cx - hx, cy + hy, cz - hz;
        set_q 4, cx - hx, cy + hy, cz + hz;
        fd = (cx - hx - cam_x) * (cx - hx - cam_x) + dy * dy + dz * dz;
        emit_world_quad fd, w_c3[$bidx], ecol, ft;
    } elif cam_x > cx + hx {
        set_q 1, cx + hx, cy - hy, cz - hz;
        set_q 2, cx + hx, cy - hy, cz + hz;
        set_q 3, cx + hx, cy + hy, cz + hz;
        set_q 4, cx + hx, cy + hy, cz - hz;
        fd = (cx + hx - cam_x) * (cx + hx - cam_x) + dy * dy + dz * dz;
        emit_world_quad fd, w_c3[$bidx], ecol, ft;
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
